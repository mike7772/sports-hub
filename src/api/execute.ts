import { getUrl } from '../utils/getUrl';
import { BACKEND_URL } from './config';
import constants from './config';

type ExecuteName = keyof typeof constants;

type ExecuteConfig = {
  name: ExecuteName;
  params?: Record<string, string | number>;
};


export async function execute<TResponse>(
  nameOrConfig: ExecuteName | ExecuteConfig,
  args: Record<string, unknown> = {},
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' = 'GET',
): Promise<TResponse> {
  let route: string | ((id: string | number) => string) | undefined;
  let params: Record<string, string | number> = {};

  if (typeof nameOrConfig === 'string') {
    route = constants[nameOrConfig];
  } else if (typeof nameOrConfig === 'object' && nameOrConfig.name) {
    route = constants[nameOrConfig.name];
    params = nameOrConfig.params || {};
  } else {
    throw new Error('Invalid name or config for execute function');
  }

  if (!route) {
    throw new Error(`Function ${String(nameOrConfig)} not registered`);
  }

  const url = `${BACKEND_URL}/${getUrl(route, params)}`;
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  };

  const response = await fetch(url, {
    method,
    headers,
    body: method === 'GET' ? null : JSON.stringify(args),
  });

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return (await response.json()) as TResponse;
}
