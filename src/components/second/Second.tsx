import React from "react";
import "./Second.css";
import dog_bowl from "../../assets/dog-bowl.png";

const NutritionSection: React.FC = () => {
  return (
    <section className="nutrition-section">
      <div className="nutrition-container">
        <div className="nutrition-left">
          <h2 className="nutrition-title">
            Nutrition is the foundation for longer, healthier lives in dogs.
          </h2>
          <p className="nutrition-text">
            Invest in your dog's future with our scientifically formulated
            superfood-powered supplements. Give them the nutrition they deserve
            and watch them thrive with vitality, energy, and the joy of a
            longer, healthier life.
          </p>

          <div className="nutrition-points">
            <h4 className="points-heading">Key Points:</h4>

            <div className="point">
              <span className="percent">97%</span>
              <p>
                Dogs choose our dog food over leading brands because of its real
                functional ingredients and delicious flavor.
              </p>
            </div>

            <div className="divider"></div>

            <div className="point">
              <span className="percent">84%</span>
              <p>
                Our dog food provides superior nutrition and a patented
                probiotic for optimal nutrient absorption.
              </p>
            </div>

            <div className="divider"></div>

            <div className="point">
              <span className="percent">92%</span>
              <p>
                Our dog food's high protein and fat digestibility contribute to
                ideal stool quality.
              </p>
            </div>
          </div>

          <button className="nutrition-button">
            Give your furry friend the gift of wholesome nutrition
          </button>
        </div>

        {/* Right Column */}
        <div className="nutrition-right">
          <img
            src={dog_bowl}
            alt="Dog with Happy Dog Bites"
            className="nutrition-image"
          />
        </div>
      </div>
    </section>
  );
};

export default NutritionSection;
