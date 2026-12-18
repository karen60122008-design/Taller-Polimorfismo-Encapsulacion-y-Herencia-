// ---------- CLASE PADRE ----------
class Mascota {
    // ENCAPSULAMIENTO: datos privados con #
    #id
    #nombre
  #edad
    #adoptada = false

    constructor(id, nombre, edad) {
        if (isNaN(edad) || edad < 0) {
            throw new Error("La edad de " + nombre + " no es válida")
        }
        this.#id = id
        this.#nombre = nombre
        this.#edad = edad
    }

    get id() { return this.#id }
    get nombre() { return this.#nombre }
    get edad() { return this.#edad }
    get adoptada() { return this.#adoptada }

    adoptar() {
        if (this.#adoptada) {
            throw new Error(this.#nombre + " ya fue adoptada")
        }
        this.#adoptada = true
    }

    // POLIMORFISMO: los cuidados y la comida cambian según el animal
    cuidados() { return "Cuidados generales" }
    alimentoDiario() { return 0 }
    tipo() { return "Mascota" }
}

// ---------- HERENCIA: clases hijas ----------
class Perro extends Mascota {
    cuidados() { return "Paseos dos veces al día, baño cada 20 días y vacunas anuales" }
    alimentoDiario() { return 500 }
    tipo() { return "Perro" }
}

class Gato extends Mascota {
    cuidados() { return "Rascador, caja de arena limpia y las vacunas anuales" }
    alimentoDiario() { return 200 }
    tipo() { return "Gato" }
}

// ---------- ARREGLOS: mascotas y solicitudes ----------
class Centro {
    #mascotas = []
    #solicitudes = []

    agregarMascota(mascota) {
        for (let i = 0; i < this.#mascotas.length; i++) {
            if (this.#mascotas[i].id === mascota.id) {
                throw new Error("El identificador " + mascota.id + " ya está registrado")
            }
        }
        this.#mascotas.push(mascota)
    }

    buscarMascota(id) {
        for (let i = 0; i < this.#mascotas.length; i++) {
            if (this.#mascotas[i].id === id) {
                return this.#mascotas[i]
            }
        }
        throw new Error("La mascota " + id + " no existe")
    }

    solicitarAdopcion(id, solicitante) {
        let mascota = this.buscarMascota(id)
        mascota.adoptar()
        this.#solicitudes.push({ id: id, solicitante: solicitante })
        return solicitante + " adoptó a " + mascota.nombre
    }

    mostrarMascotas() {
        for (let i = 0; i < this.#mascotas.length; i++) {
            let m = this.#mascotas[i]
            let estado = "en adopción"
            if (m.adoptada) {
                estado = "adoptada"
            }
            console.log(m.tipo() + " | " + m.id + " | " + m.nombre + " | " + m.edad + " años | " + estado)
        }
    }
}

// ============ PRUEBAS ============
let centro = new Centro()
let Teo = new Perro("P1", "Teo", 3)
let Toby = new Gato("G1", "Toby", 2)
centro.agregarMascota(Teo)
centro.agregarMascota(Toby)

console.log("--- Caso válido ---")
console.log(centro.solicitarAdopcion("P1", "Karen"))
centro.mostrarMascotas()

console.log("--- Polimorfismo (mismo método, distinto resultado) ---")
console.log("Cuidados del perro:", Teo.cuidados())
console.log("Cuidados del gato:", Toby.cuidados())
console.log("Alimento diario del perro:", Teo.alimentoDiario(), "gramos")
console.log("Alimento diario del gato:", Toby.alimentoDiario(), "gramos")

console.log("--- Casos de error ---")
try {
    new Perro("P2", "Toby", -2)
} catch (error) {
    console.log("Edad inválida -> " + error.message)
}

try {
    centro.agregarMascota(new Gato("G1", "Otra gata", 1))
} catch (error) {
    console.log("Identificador duplicado -> " + error.message)
}

try {
    centro.solicitarAdopcion("P1", "Pedro rami")
} catch (error) {
    console.log("Mascota ya adoptado -> " + error.message)
}

try {
    centro.solicitarAdopcion("X9", "Pedro rami")
} catch (error) {
    console.log("Mascota inexistente -> " + error.message)
}

console.log("--- Encapsulamiento ---")
Toby.adoptado = true // se ignora
console.log("Adoptada después de intentar cambiarlo directamente:", Toby.adoptado)
