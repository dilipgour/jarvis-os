

import { $ } from "bun";


export type WriteFileInput = { path: string; content: string };
export type RunCommandInput = { cmd: string };
export type GetWeatherInput = { place: string };
export type FetchUrlInput = { url: string };


const LINUX_CMDS = [
  "ls", "cat", "grep", "pwd", "touch", "mkdir", "rm", "mv", "cp",
  "head", "tail", "sed", "awk", "chmod", "chown", "ps", "kill",
];

function startsWithLinuxCmd(input: string) {
  const cmd = input.trim().split(" ")[0];
  return LINUX_CMDS.includes(cmd);
}

export const tools = {

fetchUrl: async (input: FetchUrlInput) => {
    try {
      const response = await fetch(input.url);
      const data = await response.text();
      return data
    } catch (error) {
      console.error('Error fetching data:', error);
      return error
    }

  },


  getWeather: async (input: GetWeatherInput) => {
    try {
      const response = await fetch(`http://wttr.com/${input.place}`);
      const data = await response.text();
      return data
    } catch (error) {
      console.error('Error fetching data:', error);
      return error
    }

  },

  writeFile: async (input: WriteFileInput) => {
    await Bun.write(input.path, input.content);
    return "File written!";
  },

  runCommand: async (input: RunCommandInput) => {

    try {
      let result;

      if (startsWithLinuxCmd(input.cmd)) {
        result = await $`wsl -d Ubuntu -- bash -c "${input.cmd}"`.quiet();
      } else {
         result = await $`powershell.exe -Command ${input.cmd}`.quiet();
      }


      return {
        stdout: result.stdout.toString(),
        stderr: result.stderr.toString(),
        exitCode: 0,
      };

    } catch (err: any) {
      return {
        stdout: "",
        stderr: err.stderr?.toString() || err.toString(),
        exitCode: 1
      };
    }

  }
} as const;








type ToolMap = typeof tools;
export type ToolName = keyof ToolMap;

export type ToolInput<T extends ToolName> = Parameters<ToolMap[T]>[0];


