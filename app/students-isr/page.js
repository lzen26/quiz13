// app/students-isr/page.js

export const revalidate = 30; // ISR: regenerates page every 30 seconds

export default function MahasiswaISR() {
  const mahasiswa = [
    { id: 1, nama: "Alice", jurusan: "Ilmu Komputer", angkatan: "Senior", ipk: 3.9 },
    { id: 2, nama: "Bob", jurusan: "Sistem Informasi", angkatan: "Junior", ipk: 3.5 },
    { id: 3, nama: "Charlie", jurusan: "Rekayasa Perangkat Lunak", angkatan: "Sophomore", ipk: 3.7 },
    { id: 4, nama: "Diana", jurusan: "Data Science", angkatan: "Senior", ipk: 3.8 },
    { id: 5, nama: "Ethan", jurusan: "Keamanan Siber", angkatan: "Freshman", ipk: 3.4 },
    { id: 6, nama: "Fiona", jurusan: "AI & Robotika", angkatan: "Senior", ipk: 4.0 },
    { id: 7, nama: "George", jurusan: "Grafis Komputer", angkatan: "Junior", ipk: 3.6 },
    { id: 8, nama: "Hannah", jurusan: "Jaringan Komputer", angkatan: "Sophomore", ipk: 3.7 },
    { id: 9, nama: "Ian", jurusan: "Rekayasa Perangkat Lunak", angkatan: "Freshman", ipk: 3.3 },
    { id: 10, nama: "Jenna", jurusan: "Interaksi Manusia-Komputer", angkatan: "Senior", ipk: 3.85 },
  ];

  const terakhirDiperbarui = new Date().toLocaleString();

  const containerStyle = {
    padding: "40px 20px",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    maxWidth: "900px",
    margin: "0 auto",
  };

  const headingStyle = {
    textAlign: "center",
    marginBottom: "10px",
    color: "#333",
  };

  const infoStyle = {
    color: "#666",
    fontSize: "0.9rem",
    textAlign: "center",
    marginBottom: "20px",
  };

  const lastUpdatedStyle = {
    textAlign: "center",
    marginBottom: "30px",
    fontWeight: "500",
  };

  const tableStyle = {
    width: "100%",
    borderCollapse: "separate",
    borderSpacing: "0 10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  };

  const thStyle = {
    backgroundColor: "#0070f3",
    color: "white",
    padding: "12px 15px",
    textAlign: "left",
    borderTopLeftRadius: "8px",
    borderTopRightRadius: "8px",
    fontWeight: "600",
    fontSize: "1rem",
  };

  const tdStyle = {
    padding: "12px 15px",
    backgroundColor: "white",
    borderBottom: "10px solid transparent",
  };

  return (
    <div style={containerStyle}>
      <h1 style={headingStyle}>Halaman Mahasiswa ISR</h1>

      <p style={infoStyle}>
        Halaman ini otomatis diperbarui setiap 30 detik.
      </p>

      <p style={lastUpdatedStyle}>
        <strong>Terakhir Diperbarui:</strong> {terakhirDiperbarui}
      </p>

      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={thStyle}>ID</th>
            <th style={thStyle}>Nama</th>
            <th style={thStyle}>Jurusan</th>
            <th style={thStyle}>Angkatan</th>
            <th style={thStyle}>IPK</th>
          </tr>
        </thead>

        <tbody>
          {mahasiswa.map(({ id, nama, jurusan, angkatan, ipk }) => (
            <tr key={id} style={{ borderRadius: "8px", boxShadow: "0 1px 4px rgba(0,0,0,0.1)" }}>
              <td style={tdStyle}>{id}</td>
              <td style={tdStyle}>{nama}</td>
              <td style={tdStyle}>{jurusan}</td>
              <td style={tdStyle}>{angkatan}</td>
              <td style={tdStyle}>{ipk.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
