
import React, { useState } from 'react'
import './Dropdown.css'

const rechargePlans = {
    Jio: [
        {
            amount: 299,
            validity: '28 days',
            data: '2GB/day',
            calls: 'Unlimited',
            sms: '100 SMS/day',
            benefits: ['Prime Video Mobile', '5G Network', 'JioCinema']
        },
        {
            amount: 749,
            validity: '90 days',
            data: '2GB/day',
            calls: 'Unlimited',
            sms: '100 SMS/day',
            benefits: ['Prime Video Mobile', '5G Network', 'JioCinema']
        },
        {
            amount: 2999,
            validity: '365 days',
            data: '2.5GB/day',
            calls: 'Unlimited',
            sms: '100 SMS/day',
            benefits: ['Prime Video Mobile', '5G Network', 'JioCinema', 'Disney+ Hotstar']
        }
    ],
    Airtel: [
        {
            amount: 299,
            validity: '28 days',
            data: '1.5GB/day',
            calls: 'Unlimited',
            sms: '100 SMS/day',
            benefits: ['Apollo 24|7 Circle', 'Wynk Music', 'HelloTunes']
        },
        {
            amount: 839,
            validity: '84 days',
            data: '2GB/day',
            calls: 'Unlimited',
            sms: '100 SMS/day',
            benefits: ['Apollo 24|7 Circle', 'Wynk Music', 'HelloTunes', 'Disney+ Hotstar']
        },
        {
            amount: 2999,
            validity: '365 days',
            data: '2GB/day',
            calls: 'Unlimited',
            sms: '100 SMS/day',
            benefits: ['Apollo 24|7 Circle', 'Wynk Music', 'HelloTunes', 'Disney+ Hotstar']
        }
    ],
    Vodafone: [
        {
            amount: 299,
            validity: '28 days',
            data: '1.5GB/day',
            calls: 'Unlimited',
            sms: '100 SMS/day',
            benefits: ['Vi Movies & TV', 'Binge All Night']
        },
        {
            amount: 699,
            validity: '90 days',
            data: '2GB/day',
            calls: 'Unlimited',
            sms: '100 SMS/day',
            benefits: ['Vi Movies & TV', 'Binge All Night', 'Weekend Data Rollover']
        },
        {
            amount: 2899,
            validity: '365 days',
            data: '1.5GB/day',
            calls: 'Unlimited',
            sms: '100 SMS/day',
            benefits: ['Vi Movies & TV', 'Binge All Night', 'Weekend Data Rollover']
        }
    ]
}

function Dropdown() {
    const [selectedOperator, setSelectedOperator] = useState(null)

    return (
        <div className="recharge-selector">
            <h2 className="title">Mobile Recharge Plans</h2>
            
            {/* Operator Selection */}
            <div className="operator-container">
                {Object.keys(rechargePlans).map((operator) => (
                    <div
                        key={operator}
                        className={`operator-card ${selectedOperator === operator ? 'active' : ''}`}
                        onClick={() => setSelectedOperator(operator === selectedOperator ? null : operator)}
                    >
                        <img 
                            src={`/images/${operator.toLowerCase()}.png`} 
                            alt={`${operator} logo`} 
                            className="operator-logo"
                        />
                        <div className="operator-name">{operator}</div>
                    </div>
                ))}
            </div>

            {/* Plans Display */}
            {selectedOperator && (
                <div className="plans-container">
                    {rechargePlans[selectedOperator].map((plan, index) => (
                        <div key={index} className="plan-card">
                            <div className="plan-amount">{plan.amount}</div>
                            
                            <div className="plan-detail">
                                <svg viewBox="0 0 24 24">
                                    <path d="M9 11H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2zm2-7h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V9h14v11z"/>
                                </svg>
                                <span>Validity: {plan.validity}</span>
                            </div>

                            <div className="plan-detail">
                                <svg viewBox="0 0 24 24">
                                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.31-8.86c-1.77-.45-2.34-.94-2.34-1.67 0-.84.79-1.43 2.1-1.43 1.38 0 1.9.66 1.94 1.64h1.71c-.05-1.34-.87-2.57-2.49-2.97V5H10.9v1.69c-1.51.32-2.72 1.3-2.72 2.81 0 1.79 1.49 2.69 3.66 3.21 1.95.46 2.34 1.15 2.34 1.87 0 .53-.39 1.39-2.1 1.39-1.6 0-2.23-.72-2.32-1.64H8.04c.1 1.7 1.36 2.66 2.86 2.97V19h2.34v-1.67c1.52-.29 2.72-1.16 2.73-2.77-.01-2.2-1.9-2.96-3.66-3.42z"/>
                                </svg>
                                <span>Data: {plan.data}</span>
                            </div>

                            <div className="plan-detail">
                                <svg viewBox="0 0 24 24">
                                    <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56-.35-.12-.74-.03-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/>
                                </svg>
                                <span>{plan.calls} Calls</span>
                            </div>

                            <div className="plan-detail">
                                <svg viewBox="0 0 24 24">
                                    <path d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"/>
                                </svg>
                                <span>{plan.sms}</span>
                            </div>

                            <div className="benefits-list">
                                {plan.benefits.map((benefit, idx) => (
                                    <div key={idx} className="benefit-item">
                                        {benefit}
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default Dropdown