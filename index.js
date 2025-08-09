const sayHello = () => {
    console.log("Hello world");
    console.log("Rama feature con validaciones");
    console.log("Rama feature con validaciones-jorge arias");
    return "Hello world";
};

module.exports = {
    sayHello
};

if (require.main === module) {
    sayHello();
}
