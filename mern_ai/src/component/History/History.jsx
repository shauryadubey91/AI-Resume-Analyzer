import { useState, useEffect, useContext } from 'react';
import styles from './History.module.css';
import Skeleton from '@mui/material/Skeleton';
import WithAuthHOC from '../../utils/HOC/withAuthHOC';
import axios from '../../utils/axios';
import { AuthContext } from '../../utils/AuthContext';

const History = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const { userInfo } = useContext(AuthContext);

  useEffect(() => {
    if (!userInfo?._id) return;

    const fetchHistory = async () => {
      setLoading(true);

      try {
        const res = await axios.get(`/api/resume/user/${userInfo._id}`);
        setData(res.data.resumes || []);
      } catch (err) {
        console.log("History Error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, [userInfo]);

  return (
    <div className={styles.History}>
      <div className={styles.HistoryCardBlock}>

        {/* 🔄 Loading */}
        {loading &&
          [1, 2, 3, 4].map((_, i) => (
            <Skeleton
              key={i}
              variant="rectangular"
              sx={{ borderRadius: "20px" }}
              width={266}
              height={280}
            />
          ))
        }

        {/* 📭 Empty */}
        {!loading && data.length === 0 && (
          <div style={{ color: "white" }}>
            No history found 😔
          </div>
        )}

        {/* 📊 Cards */}
        {!loading && data.map((item) => (
          <div key={item._id} className={styles.HistoryCard}>
            
            <div className={styles.cardPercentage}>
              {item.score || 0}%
            </div>

            <p><b>Resume:</b> {item.resume_name || "N/A"}</p>

            <p>{item.feedback || "No feedback available"}</p>

            <p>
              <b>Date:</b>{" "}
              {item.createdAt
                ? new Date(item.createdAt).toLocaleDateString()
                : "N/A"}
            </p>

          </div>
        ))}

      </div>
    </div>
  );
};

export default WithAuthHOC(History);