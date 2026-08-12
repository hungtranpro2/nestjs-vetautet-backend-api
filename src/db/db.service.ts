import { Injectable, Inject } from '@nestjs/common';
import { access, readFile, writeFile } from 'fs/promises';
import { type DbModuleOptions } from './db.module';

@Injectable()
export class DbService {
  @Inject('DB_OPTIONS')
  private options: DbModuleOptions | undefined;

  async read(): Promise<Record<string, any>> {
    const path = this.options?.path;
    if (!path) throw new Error('DB path is not configured');
    await access(path);
    const data = await readFile(path, { encoding: 'utf8' });

    const parsed: unknown = JSON.parse(data);
    return Array.isArray(parsed) ? (parsed as Record<string, any>) : [];
  }

  async write(object: Record<string, any>) {
    const path = this.options?.path;
    if (!path) throw new Error('DB path is not configured');
    await writeFile(path, JSON.stringify(object ?? []), {
      encoding: 'utf8',
    });
  }
}
