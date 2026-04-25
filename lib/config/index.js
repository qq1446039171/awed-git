const key = process.env.GITHUB_TOKEN || ''

if (!key) {
  console.error('Error: GITHUB_TOKEN environment variable is not set.')
  console.error('Please set it before running: $env:GITHUB_TOKEN = "your-token"')
  process.exit(1)
}

module.exports = { key }
