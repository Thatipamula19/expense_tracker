import React from 'react'
import classes from './navbar.module.css'
const NavBar = () => {
    return (
        <>
            <div className={classes?.nav_container}>
                <div className={classes?.logo_box}>
                    <img src="/logo.png" alt="logo" className={classes?.logo} />
                </div>
                <div className={classes?.nav_items}>
                    <ul className={classes?.nav_list}>
                        <li className={`${classes?.nav_item}`}>
                            <a className={classes?.active} href="/dashboard">Dashboard</a>
                        </li>
                        <li className={classes?.nav_item}>
                            <a href="/transactions">Transactions</a>
                        </li>
                        <li className={classes?.nav_item}>
                            <a href="/budget">Budget</a>
                        </li>
                        <li className={classes?.nav_item}>
                            <a href="/goals">Goals</a>
                        </li>
                        <li className={classes?.nav_item}>
                            <a href="/reports">Reports</a>
                        </li>
                    </ul>
                </div>
                <div className={classes?.nav_settings_box}>
                    <a href="/notifications">
                        <img src="svgs/navbar/notification_d.svg" alt="notifications" className={classes?.notifications} />
                    </a>
                    <a href="/profile">
                        <img src="svgs/navbar/user_d.svg" alt="profile" className={classes?.profile} />
                    </a>
                </div>
            </div>
        </>
    )
}

export default NavBar