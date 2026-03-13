
import { useNavigate } from "react-router-dom";

const AdminLogin = () => {
  const navigate = useNavigate();

  return (
    <section className="min-vh-100 d-flex align-items-center justify-content-center">
      <div className="container">
        <div className="row justify-content-center">
          <div className="bg-secondary col-12 col-md-6 col-lg-4 p-4 text-light border rounded shadow-sm">
            <h3 className="mb-4">Admin Login</h3>
            <form>
              <div className="mb-4">
                <label htmlFor="userName" className="form-label">
                  Username
                </label>
                <input
                  type="text"
                  name="name"
                  id="userName"
                  className="form-control border border-2 "
                  placeholder="Enter admin username"
                />

                <label htmlFor="userPassword" className="form-label">
                  Password
                </label>
                <input
                  type="text"
                  name="password"
                  id="userPassword"
                  className="form-control border border-2 "
                  placeholder="Enter admin password"
                />
              </div>
              <button
                onClick={() => navigate("/admin-page")}
                className=" mb-3 btn btn-primary w-100"
              >
                Login
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdminLogin;
