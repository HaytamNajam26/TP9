import React, { useState } from "react";
import axios from "axios";

function CompteForm() {
    const [compte, setCompte] = useState({
        solde: "",
        dateCreation: "",
        type: "COURANT", // ✅ valeur par défaut au lieu de vide
    });

    const handleChange = (e) => {
        setCompte({ ...compte, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        axios
            .post("http://localhost:8082/banque/comptes", compte)
            .then((response) => {
                alert("✅ Compte ajouté !");
                console.log(response.data);
            })
            .catch((error) => console.error("❌ Erreur :", error));
    };

    return (
        <div className="container mt-4">
            <h2>Ajouter un Compte</h2>
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label>Solde</label>
                    <input
                        type="number"
                        name="solde"
                        className="form-control"
                        onChange={handleChange}
                        value={compte.solde}
                    />
                </div>
                <div className="mb-3">
                    <label>Date de Création</label>
                    <input
                        type="date"
                        name="dateCreation"
                        className="form-control"
                        onChange={handleChange}
                        value={compte.dateCreation}
                    />
                </div>
                <div className="mb-3">
                    <label>Type</label>
                    <select
                        name="type"
                        className="form-select"
                        onChange={handleChange}
                        value={compte.type}
                    >
                        <option value="COURANT">Courant</option>
                        <option value="EPARGNE">Épargne</option>
                    </select>
                </div>
                <button type="submit" className="btn btn-primary">
                    Ajouter
                </button>
            </form>
        </div>
    );
}

export default CompteForm;
