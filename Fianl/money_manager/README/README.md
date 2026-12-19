**Documentation**

Money Manager is a budgeting app for people who have poor sense with money and wants to see if it is sensible to make a purchase. You can set a budget , record spending, and add things to a wishlist. Each wishlist item shows what would be left in its own category after the purchase or how far over budget it would put you.
pick a month in the calender to check a different month. The budget card and wishlist use the same selected month. Wishlist entries stay separate from actual expenses, so adding an item to the wishlist leaves recorded spending unchanged.

**link to my slide**

https://canva.link/7ugqy5q25m5u2uv

**steps before it runs**


npm install

npm install @reduxjs/toolkit react-redux

npm install -D tailwindcss @tailwindcss/vite

npm run server

npm run dev

( Might have to use 'npm run dev -- force' if the rugular run dev not working)

**which three things from the list you used, and what each one is doing**

Redux Toolkit

ExpenseCreate save an user input expense into JSON Server. server returns the saved expense with unique id,  component call dispatch(expenseAdded(savedExpense)).
The reducer in expensesSlice adds the saved expense to state.expenses.items. Then budget summary and Wishlist use useSelector to get the updated values and re-render. and update to page where user can see.
use rudex toolkit because budget summary and wishlist both use  updated data in store. So they can aaccess the same data in the same time. Unfinished form inputs in local state because only current form uses them.

Selectors

selectSpentByCategory filter expense by month and category, then uses .reduce() to add them up. selectRemainingCentsByCategory subtract the total spent from category budget and return the remain balance for  Wishlist.
balance changes when spending or the budget change. by use selector if I move a expense from Shopping to Food, the app recalculates the Shopping total and updates the budget check for Shopping items on the Wishlist. Each item use its own category budget.

Real form validation

I used  Week 9 form validation in Wishlist form. When user leaves a field, onBlur marks it as touched. And shows a warning message under that field if there’s a problem. Clicking Add checks every field, including the ones the user skipped. button is diabled while request is running to prevent double submitting. 
use this to make sure user doesn;t skip the data needed to calculate budget.

**One architecture decision, and your reasoning**

I put the saved records in Redux and keep the unsaved form inputs in local. Expense kept in the shared store because expense list, budget card, and wishlist all refer to it as soon as it is saved. The text in the form only matters after user submit it. This keeps the wishlist's budget check tied to actual saved spending while someone is still entering or correcting an expense.


**What broke and how I fixed it**

Initially I want to only use useState. Then figured that one expense needs to update the expense list, budget summary, and wishlist. so i switched to redux
when i added the wishlist the browser console shows 404/wishlist. i had to work backward and compare the redux dev tool message between wishlist and budget list to see where did the server data broke. i throught Once the server returned my wishlist items but I can see  wishlistLoaded  in Redux dev tools, but still no wishlist in the state. which means request worked and action had dispatched. I checked store.js and found that I hadn’t write wishlist reducer. Once I added it wishlist items showed up in the store and on page.


**what did i change in the week after presentation**

added select month for budget and wishlist
style for desktop and mobile
user can now add their own category in set budget, and once ethey save the category will get updated to dropdown


**What I would add with another week**

add a Mark as Purchased to wishlist item. when you mark it would fill the expense form with the item's name, price, and category so user could confirm the actual price and date. After expense saves, the item leave wishlist and app recalculate balance.


**this is what it looks like finally**
![alt text](<Screenshot 2026-12-18 at 9.17.21 PM.png>)
![alt text](<Screenshot 2026-12-18 at 9.19.46 PM.png>)