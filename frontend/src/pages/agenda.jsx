import api from "../services/api";
import { useState, useEffect } from "react";

export default function Agenda() {
    const [contatos, setContatos] = useState([]);
    const [message, setMessage] = useState("");
    const [nome, setNome] = useState("");
    const [sobrenome, setSobrenome] = useState("");
    const [telefone, setTelefone] = useState("");
    const [iguais, setIguais] = useState([]); 

    const fetchContatos = async () => {
        try {
            const response = await api.get("/buscar");
            setContatos(response.data);
        } catch (error) {
            console.log("Erro ao buscar:", error);
        }
    };

    useEffect(() => {
        fetchContatos();
    }, []);

    const limpar = () => {
        setNome("");
        setSobrenome("");
        setTelefone("");
    };

    const criarContato = async () => {
        await api.post("/post", {
            nome: nome.trim(),
            sobrenome: sobrenome.trim(),
            telefone: telefone.trim()
        });

        setMessage("Cadastrado com sucesso!");
        limpar();
        await fetchContatos();
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await api.get(`/verificar/${encodeURIComponent(nome.trim())}`);

            if (response.data.length > 0) {
                setIguais(response.data);
                return;
            }

            await criarContato();

        } catch (error) {
            console.log(error);
            setMessage(error.response?.data?.error || "Erro ao salvar registro!");
        }
    };

    const handleAdicionar = async (contato) => {
        try {
            await api.post(`/telefone/${contato.id_contato}`, { telefone: telefone.trim() });

            setMessage("Telefone adicionado ao contato existente!");
            setIguais([]);
            limpar();
            await fetchContatos();

        } catch (error) {
            console.log(error);
            setIguais([]);
            setMessage(error.response?.data?.error || "Erro ao adicionar telefone!");
        }
    };

    const handleCriarOutro = async () => {
        try {
            setIguais([]);
            await criarContato();

        } catch (error) {
            console.log(error);
            setMessage(error.response?.data?.error || "Erro ao salvar registro!");
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Tem certeza que deseja excluir?")) return;

        try {
            await api.delete(`/delete/${id}`);

            setMessage("Contato deletado com sucesso!");

            await fetchContatos();

        } catch (error) {
            console.log(error);
            setMessage("Erro ao excluir!");
        }
    };

    return (
        <div className="app">
            <h2>Minha Agenda</h2>

            <form onSubmit={handleSubmit}>
                <div>
                    <label>Nome</label>
                    <input
                        type="text"
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label>Sobrenome</label>
                    <input
                        type="text"
                        value={sobrenome}
                        onChange={(e) => setSobrenome(e.target.value)}
                    />
                </div>

                <div>
                    <label>Telefone</label>
                    <input
                        type="tel"
                        value={telefone}
                        onChange={(e) => setTelefone(e.target.value)}
                        placeholder="(85) 99999-0000"
                        required
                    />
                </div>

                <button type="submit">Salvar contato</button>
            </form>

            <p className="mensagem">{message}</p>

            <h3>Contatos ({contatos.length})</h3>

            <div>
                {contatos.map((contato) => (
                    <div key={contato.id_contato} className="contato">
                        <div className="contato-topo">
                            <span className="avatar">{contato.nome.charAt(0).toUpperCase()}</span>
                            <strong>{contato.nome} {contato.sobrenome}</strong>

                            <button
                                type="button"
                                className="excluir"
                                onClick={() => handleDelete(contato.id_contato)}
                            >
                                Excluir
                            </button>
                        </div>

                        <ul className="telefones">
                            {contato.telefones.map((t) => (
                                <li key={t.id_telefone}>☎ {t.numero}</li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

            {iguais.length > 0 && (
                <div className="fundo">
                    <div className="janela">
                        <h3>Já existe um contato chamado {nome.trim()}</h3>
                        <p>
                            Deseja adicionar o telefone <strong>{telefone}</strong> a um
                            contato existente?
                        </p>

                        {iguais.map((contato) => (
                            <button
                                key={contato.id_contato}
                                type="button"
                                onClick={() => handleAdicionar(contato)}
                            >
                                Adicionar a {contato.nome} {contato.sobrenome}
                            </button>
                        ))}

                        <button
                            type="button"
                            className="excluir"
                            onClick={handleCriarOutro}
                        >
                            Criar outro contato
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}