module.exports = function (grunt) {
	require('../../Gruntfile.js')(grunt)
	// 3xpr compiles to build/src/lib/ (rootDir inferred as package root due to tsconfig)
	grunt.config.set('copy.lib', { expand: true, cwd: 'build/src/lib', src: '**', dest: 'dist/' })
}
