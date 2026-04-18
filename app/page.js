"use client"
import React, { useEffect, useState } from 'react'

const Page = () => {

  const [user, setUser] = useState({});
  const [list, setList] = useState([]);
  const [hobby, setHobby] = useState([]);
  const [editId, setEditId] = useState(null);
  const [errors, setErrors] = useState({});
  const [filterData, setFliterData] = useState([]);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(3);

  const firstIndex = (page - 1) * limit;
  const lastIndex = firstIndex + limit;
  const totalPage = Math.ceil(filterData.length / limit);

  const handlechange = (e) => {
    let { name, value, checked } = e.target;

    if (name === 'hobby') {
      let newHobby = [...hobby];

      if (checked) newHobby.push(value);
      else newHobby = newHobby.filter(val => val !== value);

      setHobby(newHobby);
      setUser({ ...user, hobby: newHobby });
      return;
    }

    setUser({ ...user, [name]: value });
  }

  const validation = () => {
    let errors = {};

    if (!user.Email) errors.email = 'Email required'
    if (!user.password) errors.password = 'Password required'
    if (!user.address) errors.address = 'Address required'
    if (!user.phoneNo) errors.phoneNo = 'Phone required'
    if (!user.hobby || user.hobby.length === 0) errors.hobby = 'Select hobby'

    setErrors(errors);
    return Object.keys(errors).length === 0;
  }

  const handlesubmit = (e) => {
    e.preventDefault();
    if (!validation()) return;

    let newList = [...list];

    if (editId !== null) {
      newList = list.map(item =>
        item.id === editId ? { ...user, id: editId } : item
      );
      setEditId(null);
    } else {
      const newUser = { ...user, id: Date.now() };
      newList = [...list, newUser];
    }

    setUser({});
    setHobby([]);
    setErrors({});
    setList(newList);
    setFliterData(newList);
    localStorage.setItem('list', JSON.stringify(newList));
  }

  const handledelete = (id) => {
    const newList = list.filter(item => item.id !== id);
    setList(newList);
    setFliterData(newList);
    localStorage.setItem('list', JSON.stringify(newList));
  }

  const handleEdit = (id) => {
    const data = list.find(val => val.id === id);
    setEditId(id);
    setUser(data);
    setHobby(data.hobby || []);
  }

  const handleFilter = () => {
    let newList = list.filter(val =>
      val.Email.toLowerCase().includes(search.toLowerCase())
    );
    setFliterData(search ? newList : list);
  }

  useEffect(() => {
    handleFilter();
    setPage(1);
  }, [search])

  useEffect(() => {
    let oldData = JSON.parse(localStorage.getItem('list')) || [];
    setList(oldData);
    setFliterData(oldData);
  }, [])

  return (
    <div className='container py-4'>

      <div className='card shadow mb-4'>
        <div className='card-body'>
          <h4 className='mb-3 text-primary'>
            {editId !== null ? "Update User" : "Add User"}
          </h4>

          <form onSubmit={handlesubmit}>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label>Email</label>
                <input name='Email' onChange={handlechange} value={user.Email || ''} type="email" className="form-control" />
                <small className='text-danger'>{errors.email}</small>
              </div>

              <div className="col-md-6 mb-3">
                <label>Password</label>
                <input name='password' onChange={handlechange} value={user.password || ''} type="password" className="form-control" />
                <small className='text-danger'>{errors.password}</small>
              </div>

              <div className="col-md-6 mb-3">
                <label>Address</label>
                <input name='address' onChange={handlechange} value={user.address || ''} type="text" className="form-control" />
                <small className='text-danger'>{errors.address}</small>
              </div>

              <div className="col-md-6 mb-3">
                <label>Phone</label>
                <input name='phoneNo' onChange={handlechange} value={user.phoneNo || ''} type="text" className="form-control" />
                <small className='text-danger'>{errors.phoneNo}</small>
              </div>

              <div className="col-12 mb-3">
                <label className='me-3'>Hobby:</label>
                <div className="form-check form-check-inline">
                  <input type="checkbox" name="hobby" value="dance" checked={hobby.includes('dance')} onChange={handlechange} className="form-check-input" />
                  <label className="form-check-label">Dance</label>
                </div>
                <div className="form-check form-check-inline">
                  <input type="checkbox" name="hobby" value="Cricket" checked={hobby.includes('Cricket')} onChange={handlechange} className="form-check-input" />
                  <label className="form-check-label">Cricket</label>
                </div>
                <br />
                <small className='text-danger'>{errors.hobby}</small>
              </div>
            </div>

            <button className="btn btn-primary px-4">
              {editId !== null ? "Update" : "Submit"}
            </button>
          </form>
        </div>
      </div>

      <div className='d-flex justify-content-between mb-3'>
        <h4>User List</h4>
        <input
          type='search'
          placeholder='Search email...'
          className='form-control w-25'
          onChange={(e) => setSearch(e.target.value)}
          value={search}
        />
      </div>

      <div className="card shadow">
        <div className="card-body p-0">
          <table className="table table-hover mb-0">
            <thead className="table-dark">
              <tr>
                <th>#</th>
                <th>Email</th>
                <th>Password</th>
                <th>Address</th>
                <th>Phone</th>
                <th>Hobby</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filterData.length > 0 ? (
                filterData.slice(firstIndex, lastIndex).map((item, index) => (
                  <tr key={item.id}>
                    <td>{firstIndex + index + 1}</td>
                    <td>{item.Email}</td>
                    <td>{item.password}</td>
                    <td>{item.address}</td>
                    <td>{item.phoneNo}</td>
                    <td>
                      <span className="badge bg-info text-dark">
                        {item.hobby?.join(', ')}
                      </span>
                    </td>
                    <td>
                      <button className='btn btn-sm btn-warning me-2' onClick={() => handleEdit(item.id)}>Edit</button>
                      <button className='btn btn-sm btn-danger' onClick={() => handledelete(item.id)}>Delete</button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="text-center py-4">No Data Found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="d-flex justify-content-end mt-3">
        <ul className="pagination">
          <li className={`page-item ${page === 1 ? "disabled" : ""}`}>
            <button className="page-link" onClick={() => setPage(page - 1)}>Previous</button>
          </li>

          {[...Array(totalPage)].map((_, index) => (
            <li key={index} className="page-item">
              <button
                className={`page-link ${page === index + 1 ? "active" : ""}`}
                onClick={() => setPage(index + 1)}
              >
                {index + 1}
              </button>
            </li>
          ))}

          <li className={`page-item ${page === totalPage ? "disabled" : ""}`}>
            <button className="page-link" onClick={() => setPage(page + 1)}>Next</button>
          </li>
        </ul>
      </div>

    </div>
  )
}

export default Page;