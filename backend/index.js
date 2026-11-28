import express from 'express'
import mysql from "mysql2/promise"
import cors from "cors";

const db = await mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "12345678", 
    database: "agenda"
})

const app = express()
app.use(cors());
app.use(express.json())

app.get("/", (req, res) => {
    res.send("API com sucesso!")
})

app.get("/buscar", async (req, res) => {
    try {
        const [contatos] = await db.execute("SELECT * FROM contatos ORDER BY nome")
        const [telefones] = await db.execute("SELECT * FROM telefones")

        const resultado = contatos.map((contato) => ({
            ...contato,
            telefones: telefones.filter((t) => t.id_contato === contato.id_contato)
        }))

        res.json(resultado)

    } catch (err) {
        console.error(err)
        res.status(500).json({
            error: "Erro interno no servidor"
        })
    }
})

app.get("/verificar/:nome", async (req, res) => {
    try {
        const { nome } = req.params;

        const [rows] = await db.execute(
            "SELECT * FROM contatos WHERE nome = ?",
            [nome]
        )

        res.json(rows)

    } catch (err) {
        console.error(err)
        res.status(500).json({
            error: "Erro interno no servidor"
        })
    }
})

app.post("/post", async (req, res) => {
    try {
        const { nome, sobrenome, telefone } = req.body;

        if (!nome || !telefone) {
            return res.status(400).json({
                error: "Campos obrigatórios: nome, telefone"
            })
        }

        const [resultado] = await db.execute(
            "INSERT INTO contatos (nome, sobrenome) VALUES (?, ?)",
            [nome, sobrenome]
        )

        await db.execute(
            "INSERT INTO telefones (id_contato, numero) VALUES (?, ?)",
            [resultado.insertId, telefone]
        )

        res.status(200).json({
            message: "Contato criado com sucesso"
        })

    } catch (err) {
        console.error(err)
        res.status(500).json({
            error: "Erro interno do servidor"
        })
    }
})

app.post("/telefone/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { telefone } = req.body;

        if (!telefone) {
            return res.status(400).json({
                error: "Campo obrigatório: telefone"
            })
        }

        const [jaTem] = await db.execute(
            "SELECT * FROM telefones WHERE id_contato = ? AND numero = ?",
            [id, telefone]
        )

        if (jaTem.length > 0) {
            return res.status(400).json({
                error: "Esse telefone já está cadastrado nesse contato"
            })
        }

        await db.execute(
            "INSERT INTO telefones (id_contato, numero) VALUES (?, ?)",
            [id, telefone]
        )

        res.status(200).json({
            message: "Telefone adicionado com sucesso"
        })

    } catch (err) {
        console.error(err)
        res.status(500).json({
            error: "Erro interno no servidor"
        })
    }
})

app.delete("/delete/:id", async (req, res) => {
    try {
        const { id } = req.params;

        await db.execute(
            "DELETE from contatos WHERE id_contato = ?",
            [id]
        )

        res.status(200).json({
            message: "delete feito"
        })

    } catch (err) {
        console.error(err)
        res.status(500).json({
            error: "Erro no servidor"
        })
    }
})

const PORT = 8000

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`)
})