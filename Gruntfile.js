const fs = require('fs')
const path = require('path')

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
			// Version bump runs on develop. The release branch is then forked
			// from the bumped develop commit, so it carries the version change.
			bumpVersion: {
				cmd: 'standard-version --no-verify'
			},
			createReleaseBranch: {
				cmd: 'git checkout -b release/<%= pkgName %>-<%= version %>'
			},
			// --follow-tags pushes the vX.Y.Z tag created by standard-version.
			pushReleaseBranch: {
				cmd: 'git push -u origin release/<%= pkgName %>-<%= version %> --follow-tags'
			},
			checkoutOriginalBranch: {
				cmd: 'git checkout <%= originalBranch %>'
			}
		},
		clean: {
			build: ['build', 'tsconfig.tsbuildinfo'],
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
	grunt.registerTask('check-develop-branch', 'Abort if not on develop', function () {
		const branch = grunt.config.get('originalBranch')
		if (branch !== 'develop') {
			grunt.fail.fatal(`publish must be run from the develop branch (current: "${branch}")`)
		}
	})
	grunt.registerTask('create-package', 'create package.json for dist', function () {
		const data = grunt.file.readJSON('./package.json')
		// Resolve workspace:* references to the actual version in the monorepo
		if (data.dependencies) {
			for (const dep of Object.keys(data.dependencies)) {
				if (data.dependencies[dep].startsWith('workspace:')) {
					const depPkgPath = path.join(process.cwd(), '..', dep, 'package.json')
					if (fs.existsSync(depPkgPath)) {
						const depData = JSON.parse(fs.readFileSync(depPkgPath, 'utf8'))
						data.dependencies[dep] = `^${depData.version}`
					} else {
						grunt.fail.warn(`Cannot resolve workspace dependency: ${dep}`)
					}
				}
			}
		}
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
	// Gitflow publish (must run from develop):
	// 1. Capture and verify current branch is develop
	// 2. Build + test on develop
	// 3. Bump version on develop (commit + vX.Y.Z tag land here)
	// 4. Read bumped version and package name
	// 5. Create release/<pkg>-<version> from the bumped develop commit
	// 6. Push release branch + tags
	// 7. Return to develop
	// → Open PR: release/<pkg>-<version> → main
	// → Merge triggers GitHub Actions → npm publish
	grunt.registerTask('publish', ['exec:getOriginalBranch', 'check-develop-branch', 'dist', 'exec:bumpVersion', 'get-version', 'get-package-name', 'exec:createReleaseBranch', 'exec:pushReleaseBranch', 'exec:checkoutOriginalBranch'])
	grunt.registerTask('default', [])
}
