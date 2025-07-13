export const contactFormService = async (formObj) => {
   try {
      const response = await fetch('https://httpbin.org/post', {
         method: 'POST',
         headers: { 'Content-Type': 'application/json' },
         body: JSON.stringify(formObj)
      });

      const result = await response.json();
      console.log(result.json);

   } catch (err) {
      console.log("Error Occured: ", err);
   }
}