"""Fabric file to automate the project tasks."""
import subprocess
import json
import git
from fabric import task

def run_command(command, cwd=None):
    process = subprocess.Popen(command, shell=True, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, cwd=cwd)
    while True:
        output = process.stdout.readline()
        if output == '' and process.poll() is not None:
            break
        if output:
            print(output.strip())
    return process.poll()

def get_version():
    with open('package.json', 'r', encoding='utf8') as f:
        package = json.load(f)
    return package['version']

@task
def version(ctx):
    """Return the version."""
    print(get_version())

@task
def release(ctx):
    """Create and push a new release."""
    repo = git.Repo('.')
    current_branch = repo.active_branch.name

    run_command('standard-version')
    new_version = get_version()

    commit_message = f"chore: release\n\n#{new_version}"
    repo.index.add('*')
    repo.index.commit(commit_message)
    repo.remote().push(current_branch)
    print("Release commit created and pushed successfully")

    if any(branch.name == 'release' for branch in repo.branches):
        release_branch = repo.branches['release']
        release_branch.checkout()
    else:
        release_branch = repo.create_head('release')
    repo.remote().push('release')
    print("Create release branch and push it to the remote repository")

    main_branch = repo.branches['main']
    main_branch.checkout()
    repo.git.merge('release')
    repo.remote().push('main')
    print("Release merged into the main branch and pushed to the remote repository")

    repo.git.checkout(current_branch)
    repo.delete_head('release', force=True)
    repo.remote().push(refspec=":refs/heads/release")
    print(f"Release {new_version} created and pushed successfully")
