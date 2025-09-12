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

export default function LatihanState() {
  return (
    <div className="p-6 font-sans bg-white">
      <header className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Latihan State & Event Handling</h1>
      </header>
      <main>
        <Latihan1 />
        <Latihan2 />
        <Latihan3 />
        <Latihan4 />
        <Latihan5 />
        <Latihan6 />
      </main>
    </div>
  );
}
