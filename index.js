#!/usr/bin/env node

const program = require('commander')
const init = require('./lib/core/init')

program.version(require('./package.json').version)

init()

program.parse(process.argv)
