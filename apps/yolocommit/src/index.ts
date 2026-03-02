#!/usr/bin/env bun

import { Command } from "@effect/cli";
import { BunContext, BunRuntime } from "@effect/platform-bun";
import { Console, Effect } from "effect";
import { YOLOCOMMIT_SLOGAN } from "@better-tool/cli-utils";

const command = Command.make("yolocommit", {}, () =>
  Console.log(YOLOCOMMIT_SLOGAN),
);

const cli = Command.run(command, {
  name: "yolocommit",
  version: "0.0.1",
});

cli(process.argv).pipe(Effect.provide(BunContext.layer), BunRuntime.runMain);
