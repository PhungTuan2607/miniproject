import React from "react";

const Dashboard = () => {
  return (
    <div style={{ padding: "2rem" }}>
      <section>
        <h2>Danh sách người dùng</h2>
      </section>

      <nav>
        <button onClick={() => console.log("Đi tới trang hồ sơ")}>Hồ sơ</button>
        <button onClick={() => console.log("Đăng xuất")}>Đăng xuất</button>
      </nav>
    </div>
  );
};

export default Dashboard;
