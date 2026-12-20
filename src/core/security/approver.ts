import { spawn } from "node:child_process";
import { LEAF_ICON_PNG_BASE64 } from "./leaf-icon.js";

export type Decision = "approved" | "denied" | "unavailable";

export interface ApprovalRequest {
  description: string;
  seconds: number;
  signal: AbortSignal;
  kind?: "approval" | "handoff";
}

export interface Approver {
  request(request: ApprovalRequest): Promise<Decision>;
}

export interface DialogCommand {
  command: string;
  args: string[];
  env?: Record<string, string>;
  /** null significa que el diálogo no se pudo mostrar. */
  interpret: (code: number | null, stdout: string) => Decision | null;
}

/** Lo que dice el diálogo: un titular, la acción pedida (con datos de la página) y una nota. */
export interface DialogMessage {
  title: string;
  detail: string;
  note: string;
}

const APPROVE = "Aprobar";
const REJECT = "Rechazar";

export function dialogMessage(kind: "approval" | "handoff", description: string): DialogMessage {
  return kind === "handoff"
    ? {
      title: "El agente espera tu intervención",
      detail: description,
      note: "Haz tu parte en el navegador y pulsa Continuar. Puedes cancelar el relevo.",
    }
    : {
      title: "Un agente de IA pide permiso para esta acción",
      detail: description,
      note: "Apruébala solo si la has pedido tú.",
    };
}

/** El mismo mensaje en un solo texto, para los diálogos que no tienen titular. */
export function dialogText({ title, detail, note }: DialogMessage): string {
  return `${title}:\n\n${detail}\n\n${note}`;
}

/**
 * Alerta de macOS (NSAlert) en JavaScript for Automation: titular en negrita,
 * la acción en un recuadro y la hoja de AlfalfaBrowser como icono. El primer
 * botón (rechazar) es el predeterminado. Todo el texto llega por argv.
 */
const MAC_ALERT_SCRIPT = `function run(argv) {
  ObjC.import("Cocoa");
  var title = argv[0], detail = argv[1], note = argv[2], reject = argv[3], approve = argv[4];
  var seconds = parseInt(argv[5], 10) || 30, icon = argv[6] || "";
  if (detail.length > 500) detail = detail.slice(0, 500) + "…";
  var app = $.NSApplication.sharedApplication;
  app.setActivationPolicy($.NSApplicationActivationPolicyAccessory);
  var alert = $.NSAlert.alloc.init;
  alert.messageText = title;
  alert.informativeText = note;
  alert.alertStyle = $.NSAlertStyleWarning;
  if (icon) {
    var data = $.NSData.alloc.initWithBase64EncodedStringOptions(icon, 0);
    var image = data.isNil() ? null : $.NSImage.alloc.initWithData(data);
    if (image && !image.isNil()) alert.icon = image;
  }
  // Rechazar es siempre el botón por defecto (Return), también cuando se llama «Cancelar».
  alert.addButtonWithTitle(reject).keyEquivalent = "\\r";
  alert.addButtonWithTitle(approve).keyEquivalent = "";
  var width = 272, pad = 10, inset = 14;
  var text = $.NSTextField.wrappingLabelWithString(detail);
  text.font = $.NSFont.systemFontOfSize(13);
  text.selectable = true;
  text.preferredMaxLayoutWidth = width - pad * 2;
  var fit = text.sizeThatFits($.NSMakeSize(width - pad * 2, 10000));
  var height = Math.min(Math.ceil(fit.height), 240);
  var box = $.NSBox.alloc.initWithFrame($.NSMakeRect(inset, 0, width, height + pad * 2));
  box.boxType = $.NSBoxCustom;
  box.titlePosition = $.NSNoTitle;
  box.cornerRadius = 8;
  box.borderWidth = 1;
  box.borderColor = $.NSColor.separatorColor;
  box.fillColor = $.NSColor.textBackgroundColor;
  box.contentViewMargins = $.NSMakeSize(0, 0);
  text.frame = $.NSMakeRect(pad, pad, width - pad * 2, height);
  box.contentView.addSubview(text);
  var holder = $.NSView.alloc.initWithFrame($.NSMakeRect(0, 0, width + inset * 2, height + pad * 2));
  holder.addSubview(box);
  alert.accessoryView = holder;
  var timer = $.NSTimer.timerWithTimeIntervalRepeatsBlock(seconds, false, function () { app.abortModal; });
  $.NSRunLoop.currentRunLoop.addTimerForMode(timer, $.NSModalPanelRunLoopMode);
  app.activateIgnoringOtherApps(true);
  var response = alert.runModal;
  timer.invalidate;
  if (response === $.NSAlertFirstButtonReturn) return reject + "|false";
  if (response === $.NSAlertSecondButtonReturn) return approve + "|false";
  if (response === $.NSModalResponseAbort) return "|true";
  return "";
}`;

/** Los datos de la página siempre viajan como argumento o variable, nunca dentro de un script. */
export function dialogCommands(
  platform: NodeJS.Platform,
  message: DialogMessage,
  seconds: number,
  env: NodeJS.ProcessEnv = process.env,
  kind: "approval" | "handoff" = "approval",
): DialogCommand[] {
  const approve = kind === "handoff" ? "Continuar" : APPROVE;
  const reject = kind === "handoff" ? "Cancelar" : REJECT;
  const text = dialogText(message);
  if (platform === "darwin") {
    return [
      {
        command: "osascript",
        args: [
          "-l",
          "JavaScript",
          "-e",
          MAC_ALERT_SCRIPT,
          message.title,
          message.detail,
          message.note,
          reject,
          approve,
          String(seconds),
          LEAF_ICON_PNG_BASE64,
        ],
        // Una salida inesperada significa que la alerta no se mostró: se prueba el diálogo clásico.
        interpret: (code, stdout) => {
          if (code !== 0) return null;
          const answer = stdout.trim();
          if (answer === `${approve}|false`) return "approved";
          if (answer === `${reject}|false` || answer === "|true") return "denied";
          return null;
        },
      },
      {
        command: "osascript",
        args: [
          "-e",
          "on run argv",
          "-e",
          `set r to display dialog (item 1 of argv) with title "AlfalfaBrowser" ` +
            `buttons {"${reject}", "${approve}"} default button "${reject}" with icon caution ` +
            "giving up after (item 2 of argv as integer)",
          "-e",
          'return (button returned of r) & "|" & (gave up of r)',
          "-e",
          "end run",
          text,
          String(seconds),
        ],
        interpret: (code, stdout) => {
          if (code !== 0) return null;
          return stdout.trim() === `${approve}|false` ? "approved" : "denied";
        },
      },
    ];
  }
  if (platform === "win32") {
    return [
      {
        command: "powershell.exe",
        args: [
          "-NoProfile",
          "-NonInteractive",
          "-Command",
          kind === "handoff"
            ? [
              "Add-Type -AssemblyName PresentationFramework",
              "$w = New-Object System.Windows.Window",
              "$w.Title = 'AlfalfaBrowser'",
              "$w.SizeToContent = 'WidthAndHeight'",
              "$w.WindowStartupLocation = 'CenterScreen'",
              "$p = New-Object System.Windows.Controls.StackPanel",
              "$p.Margin = 20",
              "$t = New-Object System.Windows.Controls.TextBlock",
              "$t.Text = $env:CUYBROWSER_DIALOG_TEXT",
              "$t.TextWrapping = 'Wrap'",
              "$t.Width = 480",
              "$p.Children.Add($t) | Out-Null",
              "$no = New-Object System.Windows.Controls.Button",
              "$no.Content = 'Cancelar'",
              "$no.IsCancel = $true",
              "$no.IsDefault = $true",
              "$no.Add_Click({ $w.DialogResult = $false })",
              "$p.Children.Add($no) | Out-Null",
              "$yes = New-Object System.Windows.Controls.Button",
              "$yes.Content = 'Continuar'",
              "$yes.Add_Click({ $w.DialogResult = $true })",
              "$p.Children.Add($yes) | Out-Null",
              "$w.Content = $p",
              "if ($w.ShowDialog()) { 'Yes' } else { 'No' }",
            ].join("; ")
            : "Add-Type -AssemblyName PresentationFramework; " +
              "[System.Windows.MessageBox]::Show(" +
              "$env:CUYBROWSER_DIALOG_TEXT, 'AlfalfaBrowser', 'YesNo', 'Warning', 'No')",
        ],
        env: { CUYBROWSER_DIALOG_TEXT: text },
        interpret: (code, stdout) => {
          if (code !== 0) return null;
          return stdout.trim() === "Yes" ? "approved" : "denied";
        },
      },
    ];
  }
  if (!env.DISPLAY && !env.WAYLAND_DISPLAY) return [];
  return [
    {
      command: "zenity",
      args: [
        "--question",
        "--no-markup",
        "--title=AlfalfaBrowser",
        `--text=${text}`,
        `--ok-label=${approve}`,
        `--cancel-label=${reject}`,
        "--default-cancel",
        `--timeout=${seconds}`,
      ],
      interpret: (code) => {
        if (code === 0) return "approved";
        return code === 1 || code === 5 ? "denied" : null;
      },
    },
    {
      command: "kdialog",
      args: ["--title", "AlfalfaBrowser", "--yes-label", approve, "--no-label", reject, "--yesno", text],
      interpret: (code) => {
        if (code === 0) return "approved";
        return code === 1 ? "denied" : null;
      },
    },
  ];
}

function run(dialog: DialogCommand, signal: AbortSignal): Promise<Decision | null> {
  return new Promise((resolve) => {
    let stdout = "";
    const child = spawn(dialog.command, dialog.args, {
      env: { ...process.env, ...dialog.env },
      stdio: ["ignore", "pipe", "ignore"],
      signal,
    });
    child.stdout.setEncoding("utf8");
    child.stdout.on("data", (chunk: string) => (stdout += chunk));
    child.once("error", (err) => {
      resolve(err.name === "AbortError" ? "denied" : null);
    });
    child.once("close", (code) => {
      resolve(signal.aborted ? "denied" : dialog.interpret(code, stdout));
    });
  });
}

export function createNativeApprover(platform: NodeJS.Platform = process.platform): Approver {
  return {
    async request({ description, seconds, signal, kind = "approval" }) {
      const message = dialogMessage(kind, description);
      for (const dialog of dialogCommands(platform, message, seconds, process.env, kind)) {
        const decision = await run(dialog, signal);
        if (decision) return decision;
      }
      return "unavailable";
    },
  };
}
