export const getUrl = (route: string | ((id: string | number) => string), params: Record<string, string | number> = {}) => {
    if (typeof route === 'function') {
      return route(params.id);
    }
  
    return route.replace(/\{(\w+)\}/g, (_, key) => params[key]?.toString() || '');
  };