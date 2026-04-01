import React from 'react'
import classes from './amountTrackerCards.module.css';

const amountTrackerCards = [
    {
        title: 'Total Balance',
        amount: '45,000',
        description: '2,500 this month',
        positive: true
    },
    {
        title: 'Total Income',
        amount: '12,500',
        description: '12% from last month',
        positive: true
    },
    {
        title: 'Total Expense',
        amount: '2,500',
        description: '8% from last month',
        positive: false
    },
    {
        title: 'Savings Rate',
        amount: '10%',
        description: '3% from last month',
        positive: true
    }
]
const AmountTrackerCards = () => {
    return (
        <>
            <section className={classes?.amount_tracker_card_section}>
                <div className={classes?.amount_tracker_cards_container}>
                    <div className={classes?.amount_tracker_cards}>
                        {
                            amountTrackerCards.map((item, index) => (
                                <div key={index} className={classes?.amount_tracker_card}>
                                    <p className={classes?.amount_tracker_card_title}>{item.title}</p>
                                    <p className={classes?.amount_tracker_card_amount}>{item.amount}</p>
                                    <p className={item.positive ? classes?.amount_tracker_card_positive : classes?.amount_tracker_card_negative}>
                                        {item.positive ? '+' : '-'}
                                        {item.description}
                                        {item.positive ? <img src="/svgs/dashboard/trend-up.svg" alt="positive" className={classes?.positive_icon} /> : <img src="/svgs/dashboard/trend-down.svg" alt="negative" className={classes?.negative_icon} />}
                                    </p>
                                </div>
                            ))
                        }
                    </div>
                </div>
            </section>
        </>
    )
}

export default AmountTrackerCards