import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useStore } from "@/lib/store";

type BetType = 'single' | 'combo' | 'system';

export default function Betslip() {
  const [activeTab, setActiveTab] = useState<BetType>('single');
  const [stake, setStake] = useState<number>(0);
  const [acceptOddsChanges, setAcceptOddsChanges] = useState<boolean>(false);
  
  const { betslip, clearBetslip } = useStore();
  const selections = betslip.selections || [];

  const totalOdds = selections.length > 0 
    ? selections.reduce((acc, sel) => acc * (sel.odds || 1), 1).toFixed(2)
    : '0.00';
    
  const potentialReturn = (stake * parseFloat(totalOdds)).toFixed(2);

  const handlePlaceBet = () => {
    if (selections.length === 0 || stake === 0) return;
    
    // Here you would normally make an API call to place the bet
    console.log('Placing bet:', {
      type: activeTab,
      selections,
      stake,
      potentialReturn,
      acceptOddsChanges
    });
    
    clearBetslip();
    setStake(0);
  };

  return (
    <div className="betslip">
      <div className="betslip-header">
        <div className="betslip-title">
          <span>betslip</span>
          <span className="selections-count">{selections.length}</span>
        </div>
      </div>

      <div className="betslip-tabs">
        <button 
          onClick={() => setActiveTab('single')}
          className={`tab-btn ${activeTab === 'single' ? 'active' : ''}`}
        >
          Single
        </button>
        <button 
          onClick={() => setActiveTab('combo')}
          className={`tab-btn ${activeTab === 'combo' ? 'active' : ''}`}
        >
          Combo
        </button>
        <button 
          onClick={() => setActiveTab('system')}
          className={`tab-btn ${activeTab === 'system' ? 'active' : ''}`}
        >
          System
        </button>
      </div>

      <div className="betslip-content">
        {selections.length === 0 ? (
          <div className="empty-betslip">
            <div className="empty-icon">
              <i className="fas fa-receipt"></i>
            </div>
            <h4>Your bet slip is empty!</h4>
            <p>looks like you haven't placed<br />a bet yet to your bet slip.</p>
          </div>
        ) : (
          <div className="betslip-selections">
            {selections.map((selection, index) => (
              <div key={index} className="selection-item">
                <div className="selection-header">
                  <span className="selection-type">{selection.market}</span>
                  <button className="remove-selection">
                    <i className="fas fa-times"></i>
                  </button>
                </div>
                <div className="selection-details">
                  <div className="match-teams">
                    {selection.homeTeam} vs {selection.awayTeam}
                  </div>
                  <div className="selection-choice">
                    {selection.selection} - {selection.odds}
                  </div>
                </div>
              </div>
            ))}

            <div className="bet-options">
              <div className="odds-changes">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={acceptOddsChanges}
                    onChange={(e) => setAcceptOddsChanges(e.target.checked)}
                  />
                  <span>Accept if odd changes</span>
                </label>
              </div>

              {activeTab === 'combo' && (
                <div className="combo-options">
                  <div className="combo-info">
                    <span>multy bet</span>
                    <div>overall odds: {totalOdds}</div>
                    <div>Combo (1x): 1</div>
                  </div>
                </div>
              )}

              {activeTab === 'system' && (
                <div className="system-options">
                  <div className="system-info">
                    <span>multy bet</span>
                    <select className="system-select">
                      <option>2/3 (3 Bets)</option>
                      <option>Trixie (4 Bets)</option>
                      <option>Patent (7 Bets)</option>
                    </select>
                    <div>overall odds: {totalOdds}</div>
                    <div>Combo (1x): 1</div>
                  </div>
                </div>
              )}

              <div className="stake-input">
                <label>Stake Amount</label>
                <Input
                  type="number"
                  value={stake}
                  onChange={(e) => setStake(parseFloat(e.target.value) || 0)}
                  placeholder="0.00"
                  className="stake-field"
                />
              </div>

              <div className="bet-summary">
                <div className="summary-line">
                  <span>Total stake:</span>
                  <span>{stake.toFixed(2)}</span>
                </div>
                <div className="summary-line">
                  <span>Total est. return:</span>
                  <span>{potentialReturn}</span>
                </div>
              </div>

              <Button 
                onClick={handlePlaceBet}
                className="place-bet-btn"
                disabled={selections.length === 0 || stake === 0}
              >
                place your bet
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}