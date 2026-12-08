 1. What is the action type string your toggle dispatches, and where do its two halves come from? You wrote it down in Part 5. Now say where each piece of it came from, without looking it up.

favourites/favouriteToggled
first half from slice, second from reducer


 2. Why a list of ids, rather than a favourite: true flag on each print?


The catalogue in `prints.js` owns the print details, and Redux only needs to remember which prints the user has favourited. If I stored a `favourite` flag on each print, Redux would need to hold and manage its own copy of the catalogue just to update that flag.


Before you answer: open `src/data/prints.js` and read the comment at the
top. Then ask yourself what you would have to do first in order to put a
flag on a print, and what you would own afterwards that you do not own
now. The strongest version of this answer does not talk about which is
tidier. It talks about what the store would then be responsible for.


 3. A print is removed from the catalogue, and somebody had favourited it. What happens to your app?
 Try it. Delete a print from `prints.js` after favouriting it. Describe
what you see and explain why. Then say in one sentence what a real app
would do about it. You are not required to fix it.
 
 the counting in header still count it in fav. because Catalog filters the current catalogue, but header counter count the IDs in the fav slice. 
remove IDs that doesn;t exist when the catalogue is updated.