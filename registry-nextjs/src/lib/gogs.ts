import { Octokit } from '@octokit/rest';
import { config } from './config';

const octokit = new Octokit({
  auth: config.gogs.token,
  baseUrl: config.gogs.apiUrl,
});

// Authentication functions
export async function authenticateUser(username: string, password: string) {
  try {
    // Use Gogs API to authenticate
    const response = await fetch(`${config.gogs.apiUrl.replace('/api/v1', '')}/user/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        user_name: username,
        password: password,
      }),
    });

    if (!response.ok) {
      throw new Error('Invalid credentials');
    }

    const data = await response.json();
    return {
      token: data.token || data.access_token,
      user: {
        id: data.id,
        username: data.user_name || data.username,
        email: data.email,
        full_name: data.full_name,
      },
    };
  } catch (error) {
    console.error('Authentication error:', error);
    throw new Error('Authentication failed');
  }
}

export async function createUser(username: string, email: string, password: string, fullName?: string) {
  try {
    const response = await fetch(`${config.gogs.apiUrl}/admin/users`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `token ${config.gogs.token}`,
      },
      body: JSON.stringify({
        username,
        email,
        password,
        full_name: fullName,
        login_name: username,
        must_change_password: false,
        send_notify: false,
      }),
    });

    if (!response.ok) {
      throw new Error('Failed to create user');
    }

    const data = await response.json();
    return {
      id: data.id,
      username: data.username,
      email: data.email,
      full_name: data.full_name,
    };
  } catch (error) {
    console.error('User creation error:', error);
    throw new Error('Failed to create user');
  }
}

export async function getCurrentUser(token: string) {
  try {
    const response = await fetch(`${config.gogs.apiUrl}/user`, {
      headers: {
        'Authorization': `token ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error('Invalid token');
    }

    const data = await response.json();
    return {
      id: data.id,
      username: data.username,
      email: data.email,
      full_name: data.full_name,
    };
  } catch (error) {
    console.error('Get user error:', error);
    throw new Error('Failed to get user');
  }
}

export async function listRepositories() {
  try {
    const response = await octokit.repos.listForUser({
      username: config.gogs.owner,
    });
    return response.data.map(repo => ({
      name: repo.name,
      description: repo.description,
      url: repo.html_url,
      clone_url: repo.clone_url,
      created_at: repo.created_at,
      updated_at: repo.updated_at,
    }));
  } catch (error) {
    console.error('Error listing repositories:', error);
    throw new Error('Failed to fetch packages');
  }
}

export async function getRepository(name: string) {
  try {
    const response = await octokit.repos.get({
      owner: config.gogs.owner,
      repo: name,
    });
    return {
      name: response.data.name,
      description: response.data.description,
      url: response.data.html_url,
      clone_url: response.data.clone_url,
      created_at: response.data.created_at,
      updated_at: response.data.updated_at,
    };
  } catch (error) {
    console.error('Error getting repository:', error);
    throw new Error('Package not found');
  }
}

export async function createRepository(name: string, description?: string) {
  try {
    // Usar fetch diretamente para compatibilidade com Gogs
    const response = await fetch(`${config.gogs.apiUrl}/org/${config.gogs.owner}/repos`, {
      method: 'POST',
      headers: {
        'Authorization': `token ${config.gogs.token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name,
        description: description || `Pacote Dryad: ${name}`,
        private: false,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Gogs create repo error:', errorText);
      throw new Error(`Failed to create repository: ${response.statusText}`);
    }

    const data = await response.json();
    return {
      name: data.name,
      description: data.description,
      url: data.html_url,
      clone_url: data.clone_url,
      created_at: data.created_at,
      updated_at: data.updated_at,
    };
  } catch (error) {
    console.error('Error creating repository:', error);
    throw new Error('Failed to create package');
  }
}

export async function repositoryExists(name: string): Promise<boolean> {
  try {
    const response = await fetch(`${config.gogs.apiUrl}/repos/${config.gogs.owner}/${name}`, {
      headers: {
        'Authorization': `token ${config.gogs.token}`,
      },
    });
    return response.ok;
  } catch (error) {
    return false;
  }
}

export async function createRelease(
  packageName: string,
  version: string,
  changelog: string
) {
  try {
    const response = await fetch(`${config.gogs.apiUrl}/repos/${config.gogs.owner}/${packageName}/releases`, {
      method: 'POST',
      headers: {
        'Authorization': `token ${config.gogs.token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        tag_name: `v${version}`,
        name: `${packageName} v${version}`,
        body: changelog || `Release ${version}`,
        draft: false,
        prerelease: false,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Gogs create release error:', errorText);
      throw new Error(`Failed to create release: ${response.statusText}`);
    }

    const data = await response.json();
    return {
      id: data.id,
      tag_name: data.tag_name,
      name: data.name,
      upload_url: data.upload_url,
      tarball_url: data.tarball_url,
      zipball_url: data.zipball_url,
    };
  } catch (error) {
    console.error('Error creating release:', error);
    throw new Error('Failed to create release');
  }
}

export async function uploadReleaseAsset(
  packageName: string,
  releaseId: number,
  fileName: string,
  fileBuffer: Buffer
) {
  try {
    const FormData = require('form-data');
    const form = new FormData();
    form.append('attachment', fileBuffer, fileName);

    const response = await fetch(`${config.gogs.apiUrl}/repos/${config.gogs.owner}/${packageName}/releases/${releaseId}/assets?name=${fileName}`, {
      method: 'POST',
      headers: {
        'Authorization': `token ${config.gogs.token}`,
        ...form.getHeaders(),
      },
      body: form,
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Gogs upload asset error:', errorText);
      throw new Error(`Failed to upload asset: ${response.statusText}`);
    }

    const data = await response.json();
    return {
      id: data.id,
      name: data.name,
      browser_download_url: data.browser_download_url,
    };
  } catch (error) {
    console.error('Error uploading release asset:', error);
    throw new Error('Failed to upload package file');
  }
}

export async function addFileToRepository(
  packageName: string,
  filePath: string,
  content: string,
  message: string
) {
  try {
    await octokit.repos.createOrUpdateFileContents({
      owner: config.gogs.owner,
      repo: packageName,
      path: filePath,
      message: message,
      content: Buffer.from(content).toString('base64'),
    });
  } catch (error) {
    console.error('Error adding file to repository:', error);
    throw new Error('Failed to add file to repository');
  }
}

export async function listReleases(packageName: string) {
  try {
    const response = await octokit.repos.listReleases({
      owner: config.gogs.owner,
      repo: packageName,
    });
    
    return response.data.map(release => ({
      tag_name: release.tag_name,
      name: release.name,
      body: release.body,
      created_at: release.created_at,
      tarball_url: release.tarball_url,
      zipball_url: release.zipball_url,
    }));
  } catch (error) {
    console.error('Error listing releases:', error);
    return [];
  }
}

export async function getRelease(packageName: string, version: string) {
  try {
    const response = await octokit.repos.getReleaseByTag({
      owner: config.gogs.owner,
      repo: packageName,
      tag: `v${version}`,
    });
    
    return {
      tag_name: response.data.tag_name,
      name: response.data.name,
      body: response.data.body,
      created_at: response.data.created_at,
      tarball_url: response.data.tarball_url,
      zipball_url: response.data.zipball_url,
      assets: response.data.assets?.map(asset => ({
        name: asset.name,
        browser_download_url: asset.browser_download_url,
        size: asset.size,
      })) || [],
    };
  } catch (error) {
    console.error('Error getting release:', error);
    return null;
  }
}

/**
 * Initialize a Git repository with a commit and tag
 * This is needed because Gogs doesn't support creating releases via API
 */
export async function initializeRepositoryWithTag(
  packageName: string,
  version: string,
  description: string
): Promise<string> {
  const { execSync } = require('child_process');
  const fs = require('fs');
  const path = require('path');
  const os = require('os');
  
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'oak-repo-'));
  const cloneUrl = `http://rootuser:${config.gogs.token}@${config.gogs.apiUrl.replace('http://', '').split('/')[0]}/${config.gogs.owner}/${packageName}.git`;
  const downloadUrl = `${config.gogs.url}/${config.gogs.owner}/${packageName}/archive/v${version}.tar.gz`;
  
  try {
    // Initialize git repo
    execSync('git init', { cwd: tempDir });
    execSync('git config user.email "oak@dryad.local"', { cwd: tempDir });
    execSync('git config user.name "Oak Package Manager"', { cwd: tempDir });
    
    // Create README
    const readme = `# ${packageName}\n\n${description}\n\n## Installation\n\n\`\`\`bash\noak install ${packageName}\n\`\`\`\n`;
    fs.writeFileSync(path.join(tempDir, 'README.md'), readme);
    
    // Commit and push
    execSync('git add README.md', { cwd: tempDir });
    execSync('git commit -m "Initialize package"', { cwd: tempDir });
    execSync(`git remote add origin ${cloneUrl}`, { cwd: tempDir });
    execSync('git push -u origin master', { cwd: tempDir });
    
    // Create and push tag
    execSync(`git tag -a v${version} -m "Release ${version}"`, { cwd: tempDir });
    execSync(`git push origin v${version}`, { cwd: tempDir });
    
    // Cleanup
    fs.rmSync(tempDir, { recursive: true, force: true });
    
    return downloadUrl;
  } catch (error) {
    // Cleanup on error
    try {
      fs.rmSync(tempDir, { recursive: true, force: true });
    } catch {}
    console.error('Error initializing repository:', error);
    throw new Error('Failed to initialize repository with tag');
  }
}