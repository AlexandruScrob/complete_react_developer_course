// Callback hell:
// getUser("facebook/yiuazhang", (user, error) => {
//     if (error) {
//         throw (error)
//     }

//     const userId = user.id;

//     getFriends(userId, (friends, error) => {
//         if (error) {
//             throw (error)
//         }

//         const john = friends.find(//...)

//         getPost(john, (posts, error) => {
//             if (error) {
//                 throw (error)
//             }

//             const recentPost = posts[0];

//             getCommentsForPost(recentPost, (comments, error) => {
//                 if (error) {
//                     throw (error)
//                 }

//                 displayComments(comments);
//             })
//         })
//     })
// })

const myPromise = new Promise((resolve, reject) => {
  if (true) {
    setTimeout(() => {
      resolve("I have succeeded");
    }, 1000);
  } else {
    reject("I have failed");
  }
});

myPromise
  .then((value) => value + "!!!!")
  .then((newValue) => console.log(newValue))
  .catch((rejectValue) => console.log(rejectValue));
