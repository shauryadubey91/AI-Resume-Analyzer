import React, { useState, useEffect } from 'react';
import styles from './Admin.module.css';
import Skeleton from '@mui/material/Skeleton';
import WithAuthHOC from '../../utils/HOC/withAuthHOC';
import axios from '../../utils/axios';

const Admin = () => {

  const [data, setData] = useState([]);
  const [loader, setLoader] = useState(false);

  useEffect(() => {

    const fetchAllData = async () => {
      setLoader(true);

      try {
        const response = await axios.get(
          'http://localhost:4000/api/resume/get'
        );

        setData(response.data.resumes || []);

      } catch (err) {
        console.log(err);
        alert(err?.response?.data?.message || "Something Went Wrong");
      } finally {
        setLoader(false);
      }
    };

    fetchAllData();

  }, []);

  return (
    <div className={styles.Admin}>
      <div className={styles.AdminBlock}>

        {/* 🔄 Loading */}
        {loader && (
          <>
            {[1,2,3].map((_, i) => (
              <Skeleton
                key={i}
                variant="rectangular"
                sx={{ borderRadius: "20px" }}
                width={266}
                height={400}
              />
            ))}
          </>
        )}

        {/* 📭 Empty */}
        {!loader && data.length === 0 && (
          <div style={{ color: "white" }}>
            No data available 😔
          </div>
        )}

        {/* 📊 Data */}
        {!loader && data.map((item) => (
          <div key={item._id} className={styles.AdminCard}>
            
            <h2>{item?.user?.name || "Unknown User"}</h2>

            <p style={{ color: "blue" }}>
              {item?.user?.email || "No Email"}
            </p>

            <h3>Score : {item?.score || 0}%</h3>

            <p>{item?.feedback || "No feedback available"}</p>

          </div>
        ))}

      </div>
    </div>
  );
};

export default WithAuthHOC(Admin);