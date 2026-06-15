const fs = require('fs')

module.exports = function (grunt) {
	require('load-grunt-tasks')(grunt)
	grunt.initConfig({
		originalBranch: '',
		version: '',
		exec: {
			lint: { cmd: 'npx eslint src' },
			test: { cmd: 'npx jest --config ../../jest-unit-config.json --rootDir .' },
			tsc: { cmd: 'npx tsc' },
			doc: { cmd: 'npx typedoc --plugin typedoc-plugin-markdown --out doc/source src/lib/index.ts' },
			getOriginalBranch: {
				cmd: 'git branch | sed -n -e \'s/^\\* \\(.*\\)/\\1/p\'',
				callback: function (error, stdout, stderr) {
					if (error) {
						grunt.log.error(stderr)
					} else {
						grunt.config.set('originalBranch', stdout.trim())
					}
				}
			},
			bumpVersion: {
				cmd: 'standard-version --no-verify'
			},
			createReleaseBranch: {
				cmd: 'git checkout -b release/<%= pkgName %>-<%= version %>'
			},
			pushReleaseBranch: {
				cmd: 'git push -u origin release/<%= pkgName %>-<%= version %>'
			},
			checkoutOriginalBranch: {
				cmd: 'git checkout <%= originalBranch %>'
			}
		},
		clean: {
			build: ['build'],
			dist: ['dist']
		},
		copy: {
			lib: { expand: true, cwd: 'build/lib', src: '**', dest: 'dist/' },
			readme: { expand: true, src: './README.md', dest: 'dist/' },
			changeLog: { expand: true, src: './CHANGELOG.md', dest: 'dist/' },
			license: { expand: true, src: './LICENSE', dest: 'dist/' },
			jest: { src: '../../jest-unit-config.json', dest: 'dist/jest-unit-config.json' }
		}
	})
	grunt.registerTask('get-version', 'get version from package.json', function () {
		const version = grunt.file.readJSON('./package.json').version
		grunt.config.set('version', version)
	})
	grunt.registerTask('get-package-name', 'get package name from package.json', function () {
		const name = grunt.file.readJSON('./package.json').name
		grunt.config.set('pkgName', name)
	})
	grunt.registerTask('create-package', 'create package.json for dist', function () {
		const data = require('./package.json')
		delete data.devDependencies
		delete data.private
		data.scripts = {
			test: 'npx jest --config jest-unit-config.json'
		}
		data.main = 'index.js'
		data.types = 'index.d.ts'
		fs.writeFileSync('dist/package.json', JSON.stringify(data, null, 2), 'utf8')
	})
	grunt.registerTask('dist', ['clean:dist', 'clean:build', 'exec:tsc', 'exec:lint', 'exec:test', 'copy:lib', 'copy:jest', 'copy:readme', 'copy:license', 'create-package'])
	grunt.registerTask('doc', ['exec:doc'])
	grunt.registerTask('publish', ['exec:getOriginalBranch', 'dist', 'exec:bumpVersion', 'get-version', 'get-package-name', 'exec:createReleaseBranch', 'exec:pushReleaseBranch', 'exec:checkoutOriginalBranch'])
	grunt.registerTask('default', [])
}
