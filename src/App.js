import React, { useState } from "react";

function App() {
return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        paddingTop: 20
      }}
    >
      <ValidatedForm />
    </div>
  );
}

const ValidatedForm = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [accounts, setAccounts] = useState([
    { username: "NamıkKorona1", password: "1234567" }
  ]);
  const [message, setMessage] = useState("");

  const resetForm = () => {
    setUsername("");
    setPassword("");
  };

  const onSubmit = (e) => {
    e.preventDefault();

    // Karakter uzunluk kontrolü
    if (username.length > 20 || password.length > 20) {
      setMessage("⚠️ Kullanıcı adı ve şifre 20 karakteri geçemez.");
      return;
    }

    if (username.length < 6 || password.length < 6) {
      setMessage("❌ Kullanıcı adı ve şifre en az 6 karakter olmalıdır.");
      return;
    }

    const existingAccount = accounts.find(
      (acc) => acc.username === username && acc.password === password
    );

    if (existingAccount) {
      setMessage(`✅ Hoş geldiniz, ${username}!`);
      resetForm();
    } else {
      setAccounts([...accounts, { username, password }]);
      setMessage(`🆕 Yeni hesap oluşturuldu: ${username}`);
      resetForm();
    }
  };

  const handleInputChange = (setter) => (e) => {
    const value = e.target.value;
    if (value.length <= 20) {
      setter(value);
      setMessage(""); // Önceki hatayı temizle
    } else {
      setMessage("⚠️ En fazla 20 karakter girebilirsiniz.");
    }
  };

  return (
    <form
      style={{
        display: "flex",
        flexDirection: "column",
        border: "solid 1px gray",
        borderRadius: 8,
        padding: 20,
        width: 300
      }}
      onSubmit={onSubmit}
    >
      <h3 style={{ textAlign: "center" }}>Login</h3>

      <input
        value={username}
        type="text"
        placeholder="Kullanıcı adı"
        onChange={handleInputChange(setUsername)}
        style={{ marginBottom: 10, padding: 8 }}
      />

      <input
        value={password}
        type="password"
        placeholder="Şifre"
        onChange={handleInputChange(setPassword)}
        style={{ marginBottom: 10, padding: 8 }}
      />

      <button type="submit" style={{ padding: 10 }}>
        Submit
      </button>

      {message && (
        <div
          style={{
            marginTop: 15,
            padding: 10,
            backgroundColor: "#f0f0f0",
            borderRadius: 5,
            fontSize: 14
          }}
        >
          {message}
        </div>
      )}
    </form>
  );
};

export default App;
