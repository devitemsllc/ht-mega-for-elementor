const defaultConfig = require("@wordpress/scripts/config/webpack.config");
const CopyPlugin = require("copy-webpack-plugin");
const path = require('path');
const glob = require('glob');

const phpCopyPatterns = glob.sync('src/blocks/*/index.php', { cwd: __dirname }).map( phpFile => ({
	from: phpFile,
	to: phpFile.replace('src/', ''),
	transform( content ) {
		return content.toString()
			.replace(/HTMEGA_BLOCK_URL \. 'src\/assets\//g,  "HTMEGA_BLOCK_URL . 'build/assets/")
			.replace(/HTMEGA_BLOCK_URL \.'src\/assets\//g,   "HTMEGA_BLOCK_URL .'build/assets/")
			.replace(/HTMEGA_BLOCK_PATH \. '\/src\/assets\//g, "HTMEGA_BLOCK_PATH . '/build/assets/");
	},
}));

module.exports = {
	...defaultConfig,
	entry: {
		'blocks-htmega': './src/blocks.js'
	},
	output: {
		path: path.join(__dirname, './build'),
		filename: '[name].js'
	},
	resolve: {
		alias: {
			'@assets': path.resolve(__dirname, 'src/assets'),
			'@components': path.resolve(__dirname, 'src/components'),
			'@utils': path.resolve(__dirname, 'src/utils'),
		},
	},
	plugins: [
		...defaultConfig.plugins,
		new CopyPlugin({
			patterns: [
				...phpCopyPatterns,
				{ from: 'src/assets', to: 'assets' },
			],
		}),
	],
};