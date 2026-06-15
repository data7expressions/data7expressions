module.exports = function (grunt) {
	require('../../Gruntfile.js')(grunt)
	// h3lp compiles to build/src/lib/ (rootDir inferred as package root)
	grunt.config.set('copy.lib', { expand: true, cwd: 'build/src/lib', src: '**', dest: 'dist/' })
}
