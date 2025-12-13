// Decorador que proporciona valores por defecto
function WithDefaults() {
  return function (
    _target: any,
    _propertyKey: string,
    descriptor: PropertyDescriptor
  ) {
    const originalMethod = descriptor.value;

    descriptor.value = function (...args: any[]) {
      if (args[0] && typeof args[0] === 'object') {
        args[0] = {
          id: args[0].id || Date.now(),
          username: args[0].username || 'user_' + Date.now(),
          password: args[0].password || 'defaultPassword123',
          ...args[0]
        };
      }
      return originalMethod.apply(this, args);
    };

    return descriptor;
  };
}

// Decorador que valida argumentos
function ValidateNotNull() {
  return function (
    _target: any,
    propertyKey: string,
    descriptor: PropertyDescriptor
  ) {
    const originalMethod = descriptor.value;

    descriptor.value = function (...args: any[]) {
      for (let i = 0; i < args.length; i++) {
        if (args[i] === null || args[i] === undefined) {
          throw new Error(`El argumento ${i} en ${propertyKey} no puede ser null o undefined`);
        }
      }
      return originalMethod.apply(this, args);
    };

    return descriptor;
  };
}

// Decorador para loguear
function LogMethod() {
  return function (
    _target: any,
    propertyKey: string,
    descriptor: PropertyDescriptor
  ) {
    const originalMethod = descriptor.value;

    descriptor.value = function (...args: any[]) {
      console.log(`Llamando a ${propertyKey} con argumentos:`, args);
      const result = originalMethod.apply(this, args);
      console.log(`Resultado de ${propertyKey}:`, result);
      return result;
    };

    return descriptor;
  };
}

export { WithDefaults, ValidateNotNull, LogMethod };