import { h3lp } from '@data7expressions/h3lp'

module.exports = async () => {
	const { version } = JSON.parse(await h3lp.fs.read('../package.json') || '')
	console.log(`v${version}`)
}
