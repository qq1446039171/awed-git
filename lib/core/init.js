const program = require('commander')
const { pushRepo } = require('./action')
const createCommands = () => {
  program
    .command('init')
    .description('create a repository and push to GitHub')
    .action(pushRepo) //执行完create后操作
}
module.exports = createCommands
