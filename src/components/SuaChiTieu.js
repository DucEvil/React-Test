import { useState, useEffect } from "react";

const SuaChiTieu = ({ duLieuBanDau, onLuu, onHuy }) => {
  const [duLieuSua, setDuLieuSua] = useState(duLieuBanDau);

  useEffect(() => {
    setDuLieuSua(duLieuBanDau);
  }, [duLieuBanDau]);

  const handleChange = (e) => {
    const {} = e.target;
    setDuLieuSua(prev => ({
      ...prev,
      
    }));
  };

  const handleSubmit = () => {
    if (!duLieuSua.name || !duLieuSua.email || !duLieuSua.phone || !duLieuSua.sex) {
      alert("Nhập thông tin đầy đủ!");
      return;
    }
    onLuu(duLieuSua);
  };
  const handleRadioChange = (e) => {
    setDuLieuSua({ ...duLieuSua, sex: e.target.value });
  };

  return (
    <div className="w-100">
      <input
        className="form-control mb-1"
        name="ten"
        value={duLieuSua.name}
        onChange={handleChange}
        placeholder="Họ và Tên"
      />
      <input
        className="form-control mb-1"
        type="email"
        name="email"
        value={duLieuSua.email}
        onChange={handleChange}
        placeholder="Email"
      />
      <input
        type="phone"
        className="form-control mb-1"
        name="phone"
        value={duLieuSua.phone}
        onChange={handleChange}
        placeholder="Phone"
      />
      <select className="form-select mb-2"name="sex"value={duLieuSua.position}onChange={handleChange}>
        <option value="SL">--Select Position--</option>
        <option value="Staff">Staff</option>
        <option value="Manager">Manager</option>
        <option value="CEO">CEO</option>
      </select>
      <div>
                <input 
                  type="radio" 
                  name="sex" 
                  value="male" 
                  checked={duLieuSua.sex === "male"} 
                  onChange={handleRadioChange} 
                />
                Male
              </div>
              <div>
                <input 
                  type="radio" 
                  name="sex" 
                  value="female" 
                  checked={duLieuSua.sex === "female"} 
                  onChange={handleRadioChange} 
                />
                Female
              </div>
      <button className="btn btn-success btn-sm me-2" onClick={handleSubmit}>
        Lưu
      </button>
      <button className="btn btn-secondary btn-sm" onClick={onHuy}>
        Hủy
      </button>
    </div>
  );
};

export default SuaChiTieu;
