import { useState } from 'react';

const Latihan1 = () => {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount((prev) => prev + 1);
  };

  return (
    <div className="p-4 border rounded-lg bg-gray-50 mb-6">
      <h3 className="text-2xl font-semibold mb-2">Latihan 1: Counter</h3>
      <p className="mb-4">
        Angka saat ini: <span className="font-bold text-xl">{count}</span>
      </p>
      <button type="button" onClick={handleIncrement} className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400" aria-label="Button tambah">
        Tambah 1
      </button>
    </div>
  );
};

const Latihan2 = () => {
  const [text, setText] = useState('');

  const handleChange = (e) => {
    setText(e.target.value);
  };

  return (
    <div className="p-4 border rounded-lg bg-gray-50 mb-6">
      <h3 className="text-2xl font-semibold mb-4">Latihan 2: Input Teks</h3>
      <input type="text" value={text} onChange={handleChange} className="border border-gray-300 p-2 rounded-md w-full mb-4" placeholder="Ketik sesuatu disini" />
      <p>
        Text Anda: <span className="font-bold text-green-600">{text}</span>
      </p>
    </div>
  );
};

const Latihan3 = () => {
  const [isVisible, setIsVisible] = useState(true);

  const handleToggle = () => {
    setIsVisible((prevIsVisible) => !prevIsVisible);
  };

  return (
    <div className="p-4 border rounded-lg bg-gray-50 mb-6">
      <h3 className="text-2xl font-semibold mb-4">Latihan 3: Toggle Elemen</h3>
      <button onClick={handleToggle} className="px-4 py-2 bg-yellow-500 text-white rounded-md hover:bg-yellow-600 mb-2">
        {isVisible ? 'Sembunyikan' : 'Tampilkan'}
      </button>
      {isVisible && <p className="p-4 bg-yellow-100 border border-yellow-300 rounded-md">Sekarang anda melihat saya</p>}
    </div>
  );
};

function Latihan4() {
  // TODO 1: Buat state bernama `items` dengan nilai awal sebuah array kosong [].
  const [items, setItems] = useState([]);
  // TODO 2: Buat state bernama `newItem` untuk menampung nilai dari input text, dengan nilai awal string kosong ''.
  const [newItem, setNewItem] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault(); // Mencegah form dari refresh halaman
    if (!newItem.trim()) return; // Jangan tambahkan jika input kosong
    // TODO 3: Perbarui state `items` dengan menambahkan `newItem` ke dalamnya.
    // PENTING: Jangan memodifikasi array state secara langsung (jangan pakai .push()).
    // Buat array baru dengan menyalin item lama dan menambahkan item baru.
    setItems((prevItems) => [...prevItems, newItem]);

    // TODO 4: Kosongkan kembali input field dengan mengosongkan state `newItem`.
    setNewItem('');
  };

  return (
    <div className="p-4 border rounded-lg bg-gray-50 mb-6">
      <h3 className="text-lg font-semibold mb-2">Latihan 4: Daftar Belanja</h3>
      <form onSubmit={handleSubmit} className="flex gap-2 mb-2">
        <input
          type="text"
          className="border border-gray-300 p-2 rounded-md flex-grow"
          placeholder="Masukan daftar belanjaan..."
          // TODO 5: Hubungkan nilai input ini ke state `newItem` dan `onChange`-nya untuk memperbarui state tersebut.
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
        />
        <button type="submit" className="px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600">
          Tambah
        </button>
      </form>
      <ul className="list-disc pl-5">
        {/* TODO 6: Gunakan .map() untuk me-render setiap item dari state `items` sebagai sebuah <li>. Jangan lupa `key` prop! */}
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

const Latihan5 = () => {
  const [user, setUser] = useState({ firstName: '', lastName: '' });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setUser((prevUser) => ({
      ...prevUser,
      [name]: value,
    }));
  };

  return (
    <div className="p-4 border bg-gray-50 rounded-md mb-6">
      <h3 className="text-2xl font-semibold mb-4">Latihan 5: Form Profile</h3>
      <div className="flex gap-4 mb-4">
        <input type="text" name="firstName" value={user.firstName} onChange={handleChange} className="border border-gray-300 p-2 rounded-md w-full" placeholder="Nama Depan" />
        <input type="text" name="lastName" value={user.lastName} onChange={handleChange} className="border border-gray-300 p-2 rounded-md w-full" placeholder="Nama Belakang" />
      </div>
      <p>
        Nama Lengkap: <span className="font-bold">{`${user.firstName} ${user.lastName}`}</span>
      </p>
    </div>
  );
};

const Latihan6 = () => {
  const [boxColor, setBoxColor] = useState();

  return (
    <div className="p-4 border rounded-lg bg-gray-50 mb-6">
      <h3 className="text-2xl font-semibold mb-4">Latihan 6: Pengubah Warna</h3>
      <div className="flex gap-4 mb-4">
        <button onClick={() => setBoxColor('bg-red-500')} className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600">
          Merah
        </button>
        <button onClick={() => setBoxColor('bg-blue-500')} className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600">
          Biru
        </button>
        <button onClick={() => setBoxColor('bg-green-500')} className="px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600">
          Hijau
        </button>
      </div>
      <div className={`w-full h-24 rounded-md transition-colors duration-300 ${boxColor}`}></div>
    </div>
  );
};

const Latihan7 = () => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);

  const handleChange = (event) => {
    const newPassword = event.target.value;
    setPassword(newPassword);

    if (newPassword.length < 8) {
      setError('Password minimal harus 8 karakter');
    } else {
      setError(null);
    }
  };

  return (
    <div className="p-4 border bg-gray-50 rounded-lg mb-6">
      <h3 className="text-2xl font-semibold mb-4">Latihan 7: Validasi Password</h3>
      <label htmlFor="password">Password:</label>
      <input type="password" id="password" value={password} onChange={handleChange} className="border border-gray-300 p-2 rounded-md w-full mt-1" />
      {error && <div className="text-red-500 text-sm mt-1">{error}</div>}
    </div>
  );
};

// const Latihan8 = () => {
//   const [calc, setCalc] = useState({
//     angka1: '',
//     angka2: '',
//     hasil: null,
//   });

//   const handleChange = (event) => {
//     const { name, value } = event.target;
//     setCalc((prevCalc) => ({ ...prevCalc, [name]: value }));
//   };

//   const tambah = () => setCalc((prevClac) => ({ ...prevClac, hasil: Number(prevClac.angka1) + Number(prevClac.angka2) }));

//   const kurang = () => setCalc((prevCalc) => ({ ...prevCalc, hasil: Number(prevCalc.angka1) - prevCalc.angka2 }));

//   const bagi = () => {
//     setCalc((prevCalc) => ({
//       ...prevCalc,
//       hasil: Number(prevCalc.angka2) !== 0 ? Number(prevCalc.angka1) / Number(prevCalc.angka2) : 'Tidak bisa dibagi 0',
//     }));
//   };

//   const kali = () => {
//     setCalc((prevCalc) => ({
//       ...prevCalc,
//       hasil: Number(prevCalc.angka1) * Number(prevCalc.angka2),
//     }));
//   };

//   const reset = () => {
//     setCalc({
//       angka1: '',
//       angka2: '',
//       hasil: null,
//     });
//   };

//   return (
//     <div className="p-4 rounded-lg border mb-6 bg-gray-50">
//       <h3 className="text-2xl font-semibold mb-4">Latihan 8: Kalkulator Sederhana</h3>
//       <div className="flex gap-2 mb-4">
//         <input type="number" value={calc.angka1} name="angka1" onChange={handleChange} placeholder="Angka 1" className="border p-2 rounded-md" />
//         <input type="number" value={calc.angka2} name="angka2" onChange={handleChange} placeholder="Angka 2" className="border p-2 rounded-md" />
//         <div className="flex gap-4 mb-4">
//           <button onClick={tambah} className="px-4 py-2 bg-blue-500 text-white rounded-md">
//             +
//           </button>
//           <button onClick={kurang} className="px-4 py-2 bg-blue-500 text-white rounded-md">
//             -
//           </button>
//           <button onClick={kali} className="px-4 py-2 bg-blue-500 text-white rounded-md">
//             x
//           </button>
//           <button onClick={bagi} className="px-4 py-2 bg-blue-500 text-white rounded-md">
//             /
//           </button>
//           <button onClick={reset} className="px-4 py-2 bg-blue-500 text-white rounded-md">
//             Reset
//           </button>
//         </div>
//         {calc.hasil !== null && <p className="text-xl font-bold">Hasil: {calc.hasil}</p>}
//       </div>
//     </div>
//   );
// };

const Latihan8 = () => {
  const [angka1, setAngka1] = useState('');
  const [angka2, setAngka2] = useState('');
  const [hasil, setHasil] = useState(null);

  // Konversi ke number (fallback ke 0 kalau kosong)
  const n1 = Number(angka1 || 0);
  const n2 = Number(angka2 || 0);

  // Operasi
  const tambah = () => setHasil(n1 + n2);
  const kurang = () => setHasil(n1 - n2);
  const kali = () => setHasil(n1 * n2);
  const bagi = () => setHasil(n2 !== 0 ? n1 / n2 : 'Tidak bisa dibagi 0');

  const reset = () => {
    setAngka1('');
    setAngka2('');
    setHasil(null);
  };

  return (
    <div className="p-4 rounded-lg border mb-6 bg-gray-50">
      <h3 className="text-2xl font-semibold mb-4">Latihan 8: Kalkulator Sederhana</h3>

      {/* Input angka */}
      <div className="flex gap-2 mb-4">
        <input type="number" value={angka1} onChange={(e) => setAngka1(e.target.value)} placeholder="Angka 1" className="border p-2 rounded-md" />
        <input type="number" value={angka2} onChange={(e) => setAngka2(e.target.value)} placeholder="Angka 2" className="border p-2 rounded-md" />
      </div>

      {/* Tombol operasi */}
      <div className="flex gap-2 mb-4">
        <button onClick={tambah} className="px-4 py-2 bg-blue-500 text-white rounded-md">
          +
        </button>
        <button onClick={kurang} className="px-4 py-2 bg-red-500 text-white rounded-md">
          -
        </button>
        <button onClick={kali} className="px-4 py-2 bg-green-500 text-white rounded-md">
          ×
        </button>
        <button onClick={bagi} className="px-4 py-2 bg-yellow-500 text-white rounded-md">
          ÷
        </button>
        <button onClick={reset} className="px-4 py-2 bg-gray-500 text-white rounded-md">
          Reset
        </button>
      </div>

      {/* Hasil */}
      {hasil !== null && <p className="text-xl font-bold">Hasil: {hasil}</p>}
    </div>
  );
};

// const Latihan9 = () => {
//   const [todos, setTodos] = useState([
//     { id: 1, text: 'Belajar React', completed: true },
//     { id: 2, text: 'Belajar Node JS', completed: false },
//     { id: 3, text: 'Belajar Postgre SQL', completed: true },
//   ]);

//   const [text, setText] = useState('');

//   const handleChange = (e) => setText(e.target.value);

//   const handleSubmit = () => {
//     if (text.trim() === '') return;

//   };

//   const handleKeyDown = (e) => {
//     if (e.key === 'enter') handleSubmit();
//   };
// };

const Latihan9 = () => {
  const [items, setItems] = useState([]);
  const [text, setText] = useState('');

  // Tambah item baru
  const handleAdd = (e) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;

    const newItem = {
      id: Date.now(), // id unik
      text: trimmed, // teks todo
      completed: false, // status awal belum selesai
    };
    setItems((prev) => [newItem, ...prev]);
    setText('');
  };

  // Toggle checklist
  const handleToggle = (id) => {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, completed: !it.completed } : it)));
  };

  // Hapus item
  const handleDelete = (id) => {
    setItems((prev) => prev.filter((it) => it.id !== id));
  };

  // Opsional: hapus semua yang selesai
  const clearCompleted = () => {
    setItems((prev) => prev.filter((it) => !it.completed));
  };

  return (
    <div className="p-4 border rounded-lg bg-gray-50 mb-6">
      <h3 className="text-2xl font-semibold mb-4">Latihan 9: Checklist To-Do</h3>

      {/* Form input */}
      <form onSubmit={handleAdd} className="flex gap-2 mb-4">
        <input type="text" value={text} onChange={(e) => setText(e.target.value)} placeholder="Tambah todo..." className="border border-gray-300 p-2 rounded-md flex-1" />
        <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">
          Tambah
        </button>
      </form>

      {/* Ringkasan */}
      <div className="flex items-center justify-between mb-3 text-sm text-gray-600">
        <span>
          Total: {items.length} • Selesai: {items.filter((i) => i.completed).length}
        </span>
        <button onClick={clearCompleted} className="px-3 py-1 rounded-md border hover:bg-gray-100">
          Hapus yang selesai
        </button>
      </div>

      {/* Daftar */}
      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item.id} className="flex items-center justify-between bg-white border rounded-md p-2">
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={item.completed} onChange={() => handleToggle(item.id)} className="h-4 w-4" />
              <span className={item.completed ? 'line-through text-gray-400' : ''}>{item.text}</span>
            </label>

            <button onClick={() => handleDelete(item.id)} className="px-3 py-1 text-white bg-red-500 hover:bg-red-600 rounded-md text-sm">
              Hapus
            </button>
          </li>
        ))}
        {items.length === 0 && <li className="text-gray-500 text-sm italic">Belum ada tugas. Tambahkan di atas.</li>}
      </ul>
    </div>
  );
};

const Latihan10 = () => {
  const [count, setCount] = useState(0);

  const increment = () => setCount((prevCount) => prevCount + 1);

  const decrement = () => setCount((prevCount) => prevCount - 1);

  const reset = () => setCount(0);

  return (
    <div className="p-4 border bg-gray-50 rounded-lg shadow-md mb-6">
      <h3 className="text-2xl font-semibold mb-4">Latihan 10: Counter dengan reset</h3>
      <p className="mb-4">
        Nilai saat ini: <span className="font-bold text-xl">{count}</span>
      </p>
      <div className="flex gap-2">
        <button type="button" onClick={decrement} className="px-4 py-2 text-white rounded-lg bg-red-500 hover:bg-red-600 focus:outline-none focus:right-2 focus:ring-red-300" aria-label="Kurangi satu">
          -1
        </button>
        <button type="button" onClick={increment} className="px-4 py-2 text-white rounded-lg bg-blue-500 hover:bg-blue-600 focus:outline-none focus:right-2 focus:ring-blue-300" aria-label="Tambah satu">
          +1
        </button>
        <button type="button" onClick={reset} className="px-4 py-2 text-white rounded-lg bg-gray-500 hover:bg-gray-600 focus:outline-none focus:right-2 focus:ring-gray-300" aria-label="Reset">
          Reset
        </button>
      </div>
    </div>
  );
};

const Latihan11 = () => {
  const [form, setForm] = useState({
    username: '',
    password: '',
  });

  const [message, setMessage] = useState(null);

  // Update field input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Submit form
  const handleSubmit = (e) => {
    e.preventDefault();

    // Validasi Sederhana
    if (!form.username.trim() || !form.password.trim()) {
      setMessage({ type: 'error', text: 'Isi semua field' });
      return;
    }
    // Jika valid
    setMessage({ type: 'Success', text: `Selamat datang, ${form.username}!` });

    // Kosongkan password untuk keamanan
    setForm((prev) => ({ ...prev, password: '' }));
  };

  return (
    <div className="p-4 border bg-gray-50 mb-6 rounded-lg max-w-md">
      <h3 className="text-2xl font-semibold mb-4">Latihan 11: Form Login</h3>
      <form className="space-y-3" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="username" className="block text-sm font-medium mb-2">
            Username
          </label>
          <input type="text" id="username" name="username" value={form.username} onChange={handleChange} className="border p-2 rounded-md w-full" placeholder="Masukkan username" />
        </div>
        <div>
          <label htmlFor="password" className="block text-sm font-medium mb-2">
            Password
          </label>
          <input type="password" name="password" id="password" value={form.password} onChange={handleChange} className="border p-2 rounded-md w-full" placeholder="Masukkan password" />
        </div>
        <button type="submit" className="px-4 py-2 text-white rounded-lg bg-blue-500 hover:bg-blue-700 w-full">
          Login
        </button>
      </form>
      {/* Pesan Hasil */}
      {message && <p className={`mt-4 text-sm font-medium ${message.type === 'error' ? 'text-red-600' : 'text-green-600'}`}>{message.text}</p>}
    </div>
  );
};

export default function LatihanState() {
  return (
    <div className="p-6 font-sans bg-white">
      <header className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800 text-center">Latihan State & Event Handling</h1>
      </header>
      <main>
        <Latihan1 />
        <Latihan2 />
        <Latihan3 />
        <Latihan4 />
        <Latihan5 />
        <Latihan6 />
        <Latihan7 />
        <Latihan8 />
        <Latihan9 />
        <Latihan10 />
        <Latihan11 />
      </main>
    </div>
  );
}
