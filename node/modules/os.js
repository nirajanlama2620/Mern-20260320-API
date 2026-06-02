import os from "os";

console.log(os.totalmem());  // Returns the total system memory (RAM) in bytes.
console.log(os.freemem());   // Returns the free available memory (RAM) in bytes.

console.log(os.cpus());      // Returns information about CPU cores in your system.

console.log(os.platform());  // Returns the operating system platform name
console.log(os.version());   // Returns the OS version information