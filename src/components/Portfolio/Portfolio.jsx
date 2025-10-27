import React, { Fragment, useEffect, useState } from "react";
import axios from "axios";
import Looding from "../Looding/Looding";
import Card from "../Card/Card";

export default function Portfolio() {
  const [Dessert, setDessert] = useState([]);

  async function getDessert() {
    let { data } = await axios.get(
      "https://www.themealdb.com/api/json/v1/1/filter.php?c=Dessert"
    );
    console.log(data.meals);
    setDessert(data.meals);
  }

  useEffect(() => {
    getDessert();
  }, []);

  const [SelectedDessert, setSelectedDessert] = useState(null);

  async function getDessertDetails(id) {
    let { data } = await axios.get(
      `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
    );
    console.log(data, "daataaaaaaa");

    setSelectedDessert(data.meals[0]);
  }

  return (
    <>
      <div className="container py-5">
        <div className="row g-4">
          {Dessert.length == 0 ? (
            <Looding /> ) : SelectedDessert ? "" : (
            Dessert.map((item) => {
              return (
                <React.Fragment key={item.idMeal}>
                  <div
                    className="col-lg-4"
                    onClick={() => getDessertDetails(item.idMeal)}
                    style={{ cursor: "pointer" }}
                  >
                    <Card img={item.strMealThumb} title={item.strMeal} />
                  </div>
                </React.Fragment>
              );
            })
          )}
          <div>
            {SelectedDessert && (
              <div className="position-relative top-0 start-0 end-0 bottom-0  bg-dark   d-flex justify-content-center align-items-center">
                <div
                  className="bg-white p-4 rounded shadow text-center overflow-scroll"
                  style={{}}
                >
                  <img
                    src={SelectedDessert.strMealThumb}
                    className="w-25 rounded mb-3"
                    alt="SelectedDessert"
                  />
                  <h3>{SelectedDessert.strMeal}</h3>
                  <p>{SelectedDessert.strInstructions}</p>
                  <button
                    className="btn btn-danger mt-3"
                    onClick={() => setSelectedDessert(null)}
                  >
                    Close
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
