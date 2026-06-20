const { teal } = require("@mui/material/colors");

const getDesignToknes = (mode) => ({
palette: {
      // @ts-ignore
      mode,
      ...(mode === "light"
        ? {
            // palette values for Light mode
            malak: {
              main: "#647488",
            },
          }
        : {
            // palette values for dark mode
            malak: {
              main: teal[500],
            },
          }),
    },
});

export default getDesignToknes;