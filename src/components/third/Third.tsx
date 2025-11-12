import React from "react";
import "./Third.css";
import kibble from "../../assets/kibble.jpg";
import dog_eating from "../../assets/dog-eating.gif";

const DigestiveHealthSection: React.FC = () => {
  return (
    <section className="digestive-section">
      <div className="digestive-grid">
        {/* Top row: Image + Text */}
        <div className="digestive-item image">
          <img src={dog_eating} alt="Dogs eating Happy Dog Bites" />
        </div>

        <div className="digestive-item text">
          <h2>
            Improve overall gastrointestinal health for better nutrient
            absorption
          </h2>
          <p>
            Through rigorous scientific studies and consultations with
            veterinarians, we have created a breakthrough formula exclusively
            tailored to combat the health challenges prevalent in dogs. A
            staggering 91% of our customers have reported significant
            improvements in their dogs' health after incorporating our product
            into their diet.
          </p>
        </div>

        {/* Bottom row: Text + Image */}
        <div className="digestive-item text">
          <h2>
            Prebiotics nourish the beneficial gut bacteria, supporting digestive
            health
          </h2>
          <p>
            Our dog food formula contains carefully selected prebiotics that
            work in harmony with the gut microbiota, providing the necessary
            nutrients for the growth and maintenance of beneficial bacteria,
            ultimately supporting digestive health.
          </p>
        </div>

        <div className="digestive-item image">
          <img src={kibble} alt="Kibble closeup" />
        </div>
      </div>
    </section>
  );
};

export default DigestiveHealthSection;
