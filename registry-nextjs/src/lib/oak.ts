import { exec } from 'child_process';
import { promisify } from 'util';
import { config } from './config';

const execAsync = promisify(exec);

export async function installPackage(packageName: string, version?: string) {
  try {
    const command = version
      ? `${config.oak.cliPath} install ${packageName}@${version}`
      : `${config.oak.cliPath} install ${packageName}`;

    const { stdout, stderr } = await execAsync(command);
    return { success: true, output: stdout, error: stderr };
  } catch (error) {
    console.error('Error installing package:', error);
    return { success: false, output: '', error: (error as Error).message };
  }
}

export async function publishPackage(packagePath: string) {
  try {
    const command = `${config.oak.cliPath} publish ${packagePath}`;
    const { stdout, stderr } = await execAsync(command);
    return { success: true, output: stdout, error: stderr };
  } catch (error) {
    console.error('Error publishing package:', error);
    return { success: false, output: '', error: (error as Error).message };
  }
}

export async function getPackageInfo(packageName: string) {
  try {
    const command = `${config.oak.cliPath} info ${packageName}`;
    const { stdout, stderr } = await execAsync(command);
    return { success: true, output: stdout, error: stderr };
  } catch (error) {
    console.error('Error getting package info:', error);
    return { success: false, output: '', error: (error as Error).message };
  }
}