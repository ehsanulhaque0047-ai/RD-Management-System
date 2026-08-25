import "bootstrap/dist/css/bootstrap.min.css";
import axios from "axios";
import Button from "react-bootstrap/Button";
import "./Dashboard.css";
import { useState, useEffect } from "react";

export default function Dashboard() {
  const [cnfi, cnfci] = useState(0);
  const [ttl, setTtl] = useState(0);
  const [dis, disCharged] = useState(0);
  const [td, tdA] = useState(0);
  const [regional, stdata] = useState([]);

  useEffect(() => {
    axios.get("https://api.rootnet.in/covid19-in/stats/latest").then((res) => {
      console.log(res.data);
      setTtl(res.data.data.summary.total);
      cnfci(res.data.data.summary.confirmedCasesIndian);
      disCharged(res.data.data.summary.discharged);
      tdA(res.data.data.summary.deaths);
      stdata(res.data.data.regional);
    });
  }, []);

  const cards = [
    {
      title: "Total cases",
      value: ttl,
      color: "#5b5ce2",
    },
    {
      title: "confirmed CasesIndian",
      value: cnfi,

      color: "#3399ff",
    },
    {
      title: "discharged",
      value: dis,

      color: "#f4b400",
    },
    {
      title: "deaths",
      value: td,

      color: "#e55353",
    },
  ];

  return (
    <>
      <h1
        style={{
          backgroundColor: "#171616",
          color: "white",
          textAlign: "center",
          marginTop: "0.6cm",
        }}
      >
        This is Covid API
      </h1>
      <div className="container-fluid px-4 mt-4">
        <div className="row justify-content-center g-4">
          {cards.map((card, index) => (
            <div
              className="col-xl-3 col-lg-4 col-md-6 col-sm-6 col-12"
              key={index}
            >
              <div
                className="card border-0 shadow"
                style={{
                  backgroundColor: card.color,
                  color: "white",
                  borderRadius: "12px",
                  height: "190px",
                }}
              >
                <div className="card-body d-flex flex-column justify-content-between">
                  <div className="d-flex justify-content-between">
                    <div>
                      <h2 className="fw-bold mb-1">
                        {card.value}

                        <small
                          className="ms-2"
                          style={{
                            fontSize: "16px",
                            fontWeight: "600",
                          }}
                        ></small>
                      </h2>

                      <h4 className="fw-normal">{card.title}</h4>
                    </div>

                    <h3>⋮</h3>
                  </div>

                  <svg width="100%" height="60">
                    <polyline
                      fill="none"
                      stroke="white"
                      strokeWidth="3"
                      points="0,40 30,35 60,12 90,18 120,38 150,22 180,45 210,28 240,50 270,34 300,45"
                    />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4"></div>
      </div>
      <div className="table">
        <table className="table table-bordered table-hover">
          <thead>
            <tr>
              <th>State</th>
              <th>Indian Cases</th>
              <th>Foreign Cases</th>
              <th>Discharged</th>
              <th>Deaths</th>
              <th>Total Confirmed</th>
            </tr>
          </thead>

          <tbody>
            {regional.map((item, index) => (
              <tr key={index}>
                <td>{item.loc}</td>
                <td>{item.confirmedCasesIndian}</td>
                <td>{item.confirmedCasesForeign}</td>
                <td>{item.discharged}</td>
                <td>{item.deaths}</td>
                <td>{item.totalConfirmed}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
