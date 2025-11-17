import data from './data/data.js';  // Đảm bảo đường dẫn đúng
import { useState, useEffect } from 'react';
import ThemChiTieu from './components/ThemChiTieu';
import SuaChiTieu from './components/SuaChiTieu';

const QuanLyChiTieu = () => {
  const [chiTieu, setChiTieu] = useState([]);
  const [chiTieuDangSua, setChiTieuDangSua] = useState(null);

  useEffect(() => {
    // Đảm bảo dữ liệu được load khi component mount
    setChiTieu(data);  // Dữ liệu JSON được import ở đây
  }, []);
  
  
  



  const handleThemChiTieu = (chiTieuMoi) => {
    const maxId = chiTieu.length > 0 ? Math.max(...chiTieu.map(item => item.id)) : 0;
    const newExpense = {
      id: maxId + 1,
      ...chiTieuMoi,
      
      
    };

    setChiTieu([...chiTieu, newExpense]);
  };

  const handleXoaChiTieu = (id) => {
    setChiTieu(chiTieu.filter(item => item.id !== id));
  };
  

  

  return (
    <div className="container mt-4">
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark"style={{height:"50px"}} >
        <div className="container-fluid">
          <a className="navbar-brand" href="#">HR Manager</a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav me-auto">
              <li className="nav-item">
                <a className="nav-link" href="">Home</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="">Contact</a>
              </li>
            </ul>
            <form className="d-flex">
              <input className="form-control me-2" type="search" placeholder="Search" />
            </form>
            <button className="btn btn-primary">Search</button>
          </div>
        </div>
      </nav>
      {/* <h2 className="text-center mb-4 text-capitalize">Quản lý chi tiêu cá nhân</h2> */}
      <div>
        <h3 className="mb-3 text-capitalize d-flex">Employee</h3>
        <div className="d-flex" style={{marginTop:"25px"}}>
              <ThemChiTieu onAddExpense={handleThemChiTieu}/>
        </div>
      </div>
      <div>
      {chiTieu.map(({ id, name, email, phone, position }) => ( 
  <div key={id} className={`d-flex justify-content-between align-items-start p-3 mb-2 rounded `}>
    <div className="flex-grow-1">
      
      

      {chiTieuDangSua === id ? (
        <SuaChiTieu
          duLieuBanDau={{ id, name, email, phone, position}}
          onLuu={(duLieuMoi) => {
            setChiTieu(prev =>
              prev.map(item =>
                item.id === id ? { ...item, ...duLieuMoi } : item
              )
            );
            setChiTieuDangSua(null);
          }}
          onHuy={() => setChiTieuDangSua(null)}
        />
      ) : (
        <div className={`text-capitalize `}> 
          {id} - <strong>{name}</strong> - {email} - {phone} - {position}
        </div>
      )}
    </div>
    <div className="ms-3 d-flex flex-row gap-2">
      {chiTieuDangSua !== id && (
        <button className="btn btn-warning btn-sm" onClick={() => setChiTieuDangSua(id)}>Edit</button>
      )}
      <button className="btn btn-danger btn-sm" onClick={() => handleXoaChiTieu(id)}>Delete</button>
    </div>
  </div>
))}

      </div>

    </div>
  );
};

export default QuanLyChiTieu;