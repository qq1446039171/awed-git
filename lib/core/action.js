const axios = require('axios')
const { RunCmd, CmdList } = require('./cmd')
const { Inquirer } = require('./inquirer')
const { key } = require('../config/index')

const pushRepo = async () => {
  Inquirer().then(({ name, description, private }) => {
    axios({
      method: 'post',
      url: 'https://api.github.com/user/repos',
      headers: {
        Authorization: `Bearer ${key}`,
        Accept: 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28'
      },
      data: {
        name,
        description,
        private
      }
    })
      .then(({ data }) => {
        console.log(`成功创建仓库：${data.html_url}`)
        console.log(`正在上传代码~`)
        for (let cmd of CmdList(data.full_name)) {
          RunCmd(cmd)
        }
        console.log(`上传完成~`)
      })
      .catch((err) => {
        const msg = err.response?.data?.message || err.message
        console.error(`创建仓库失败：${msg}`)
      })
  })
}

module.exports = { pushRepo }
