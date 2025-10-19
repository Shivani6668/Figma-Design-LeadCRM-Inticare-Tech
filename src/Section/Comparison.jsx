import React from "react";
import "../css/Comparison.css";
import withoutImg from "../assets/withoutImg.jpg";
import withImg from "../assets/withImg.jpg";
import iconCheck from "../assets/iconCheck.jpg";
import iconCross from "../assets/iconCross.jpg";
import saveHoursImg from "../assets/saveHoursImg.jpg";

const Comparison = () => {
  return (
    <section className="comparison-section">
      <h2>Stop Letting a Broken Workflow Dictate Your Sales Results.</h2>

      <div className="card-container position-relative">

        {/* LEFT CARD */}
        <div className="comparison-card without">
          <img src={withoutImg} alt="Without LeadCRM" className="top-image" />
          <h5>Without LeadCRM</h5>
          <ul>
            <li>
              <img src={iconCross} className="icon" alt="" />
              <div>
                <strong>Manual Data Entry</strong>
                <span className="badge-pill badge-red">3+ Hours wasted daily</span><br/>
                Copying LinkedIn contacts to CRM manually plus losing conversation history.
              </div>
            </li>
            <li>
              <img src={iconCross} className="icon" alt="" />
              <div>
                <strong>Incomplete Data</strong>
                <span className="badge-pill badge-red">60% Data Incomplete</span><br/>
                LinkedIn profiles missing Email and Phones from 700M+ Database.
              </div>
            </li>
            <li>
              <img src={iconCross} className="icon" alt="" />
              <div>
                <strong>No CRM Visibility</strong>
                <span className="badge-pill badge-red">Zero context available</span><br/>
                Can’t see existing CRM contacts when browsing LinkedIn profiles.
              </div>
            </li>
            <li>
              <img src={iconCross} className="icon" alt="" />
              <div>
                <strong>Limited Productivity</strong>
                <span className="badge-pill badge-red">No smart assistance</span><br/>
                Writing messages manually plus no AI assistant for reply, invite or comments.
              </div>
            </li>
          </ul>
        </div>

        <div className="vs-text">vs</div>

        {/* RIGHT CARD */}
        <div className="comparison-card with">
          <img src={withImg} alt="With LeadCRM" className="top-image" />
          <h5>
            With LeadCRM 
            <span className="badge-pill badge-green">4+ Hours/day Saved</span>
          </h5>
          <ul>
            <li>
              <img src={iconCheck} className="icon" alt="" />
              <div>
                <strong>Complete Bi-Directional Sync</strong><br/>
                Automatically sync contacts, messages, and notes between LinkedIn and your CRM in real time.
              </div>
            </li>
            <li>
              <img src={iconCheck} className="icon" alt="" />
              <div>
                <strong>700M+ Contacts + Enrichment</strong><br/>
                Get verified emails and phone numbers from a vast global database.
              </div>
            </li>
            <li>
              <img src={iconCheck} className="icon" alt="" />
              <div>
                <strong>CRM Overlay on LinkedIn</strong><br/>
                See full CRM insights directly on LinkedIn profiles without switching tabs.
              </div>
            </li>
            <li>
              <img src={iconCheck} className="icon" alt="" />
              <div>
                <strong>AI Response + Templates + Bulk Exports</strong><br/>
                Save time with AI-crafted replies, pre-built templates, and one-click data exports.
              </div>
            </li>
          </ul>
        </div>

       
      </div>

      <button className="cta-btn mt-4">Get a Free Account Now!</button>
    </section>
  );
};

export default Comparison;
