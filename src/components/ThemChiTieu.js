import { useState } from "react";

const ThemChiTieu = ({ onAddExpense }) => {
  const [chiTieuMoi, setChiTieuMoi] = useState({ 
    ten: "", 
    email: "", 
    phone: "", 
    sex:"",
    position: "-Select Postion-"
  });  
  const [hienForm, setHienForm] = useState(false);

  const handleThemChiTieu = () => {
    if (chiTieuMoi.ten && chiTieuMoi.phone && chiTieuMoi.email && chiTieuMoi.sex && chiTieuMoi.position && chiTieuMoi.sex) {
      onAddExpense({
        name: chiTieuMoi.ten,
        phone: chiTieuMoi.phone,
        email: chiTieuMoi.email,
        position: chiTieuMoi.position,
        sex: chiTieuMoi.sex,
      });
      setChiTieuMoi({ ten: "", phone: "", email: ""});
      setHienForm(false);
    }
    else{
      alert("Nhap thong tin")
    }
  };

  const handleRadioChange = (e) => {
    setChiTieuMoi({ ...chiTieuMoi, sex: e.target.value });
  };

  return (
    <div className="mb-4">
      {!hienForm && (
        <button onClick={() => setHienForm(true)} className="btn btn-primary" >+ Add</button>
      )}
      {hienForm && (
        <div className="position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-50 d-flex justify-content-center align-items-center">
          <div className="bg-white p-4 rounded" style={{ width: "400px" }}>
            <h2>New Employee</h2>
            <input className="form-control mb-2" type="text" placeholder="Tên" value={chiTieuMoi.ten} onChange={(e) => setChiTieuMoi({ ...chiTieuMoi, ten: e.target.value })} />
            <input className="form-control mb-2" type="email" placeholder="Email" value={chiTieuMoi.email} onChange={(e) => setChiTieuMoi({ ...chiTieuMoi, email: e.target.value })} />
            <input className="form-control mb-2" type="phone" placeholder="Phone" value={chiTieuMoi.phone} onChange={(e) => setChiTieuMoi({ ...chiTieuMoi, phone: e.target.value })} />
            <h6>Position</h6>
            <select className="form-select mb-2"value={chiTieuMoi.position}onChange={(e) => setChiTieuMoi({ ...chiTieuMoi, position: e.target.value })}>
              <option value="SL">--Select Position--</option>
              <option value="Staff">Staff</option>
              <option value="Manager">Manager</option>
              <option value="CEO">CEO</option>
            </select>
            <h6>Sex</h6>
            <div>
  <input 
    type="checkbox" 
    name="sex" 
    value="male" 
    checked={chiTieuMoi.sex.includes("male")} 
    onChange={handleRadioChange} 
  />
  Male
</div>
<div>
  <input 
    type="checkbox" 
    name="sex" 
    value="female" 
    checked={chiTieuMoi.sex.includes("female")} 
    onChange={handleRadioChange} 
  />
  Female
</div>

              {/* <div>
                <input 
                  type="radio" 
                  name="phuongThuc" 
                  value="Tiền mặt" 
                  checked={chiTieuMoi.phuongThuc === "Tiền mặt"} 
                  onChange={handleRadioChange} 
                />
                Tiền mặt
              </div>
              <div>
                <input 
                  type="radio" 
                  name="phuongThuc" 
                  value="Chuyển khoản" 
                  checked={chiTieuMoi.phuongThuc === "Chuyển khoản"} 
                  onChange={handleRadioChange} 
                />
                Chuyển khoản
              </div> */}
            
            <button onClick={handleThemChiTieu} className="btn btn-success" style={{ width: "150px", marginTop:"9px", marginRight:"10px"}}>Lưu</button>
            <button onClick={() => setHienForm(false)} className="btn btn-danger mt-2" style={{ width: "150px" }}>Hủy</button>
          </div>
        </div>
)}

    </div>
  );
};

export default ThemChiTieu;
