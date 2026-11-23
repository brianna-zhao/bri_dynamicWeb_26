which slice does a "show only favourites" filter belong in, and why?
-uislice because it decide which s;ice to display
what is the action type string your reducer produces? Check it in the devtools rather than guessing.
-favourites/favouriteToggled
why is the list of favourite ids a better thing to store than a favourite flag on each print?
-can count how many slice is marked as fav and also 

//in uislice and favSlice
state.favourites.ids started to be an empty list, and everytime i fav an slice the list grow with the id of that slice->['p1','p2']



final idea

build an NYC Photo Spot flitering tool that helps tourist find and save locations for photo shoots in New York City.  `useState` on the browse page to track the search text and the selected filters for weather,style, or locations.  store the saved location IDs in `App` with `useState` and pass them, along with the save and remove handlers, to the location cards and shortlist through props.