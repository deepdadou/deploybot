#!/usr/bin/env node
import { Command } from 'commander';
import { init } from './commands/init';
import { deploy } from './commands/deploy';
import { rollback } from './commands/rollback';
import { status } from './commands/status';
import { logs } from './commands/logs';
import { env } from './commands/env';

const program = new Command();

program
  .name('deploybot')
  .description('@mazhu/deploybot - 一键部署 CLI')
  .version('1.0.0');

program.command('init').description('初始化部署配置').action(init);
program.command('deploy').description('执行部署').action(deploy);
program.command('rollback').description('回滚到上一版本').action(rollback);
program.command('status').description('查看部署状态').action(status);
program.command('logs').description('查看部署日志').action(logs);
program.command('env <key>=<value>').description('设置环境变量').action(env);

program.parse(process.argv);

if (!process.argv.slice(2).length) {
  program.help();
}
