import { Command } from "commander";
import { registerCommands } from "./commands/index.js";

const plugin = {
  name: "plugin-twitter",
  version: "0.1.0",
  install(cli: Command) {
    let toolsCmd = cli.commands.find(cmd => cmd.name() === "tools");
    if (!toolsCmd) toolsCmd = cli.command("tools");

    let cmd = toolsCmd.commands.find(cmd => cmd.name() === "plugin-twitter");
    if (!cmd) cmd = toolsCmd.command("plugin-twitter");

    registerCommands(cmd, { prefix: "", plugin: "plugin-twitter" });
  },
};

export default plugin;
