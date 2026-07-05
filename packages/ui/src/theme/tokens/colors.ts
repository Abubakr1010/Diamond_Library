const orangePalette = {
    400: '#FF571A', //primary color 
    1100: '#190700', 
};

const neutralPalette = {
    white: '#ffffff',
    black: '#000000',
};

const greyPalette = {
    100: '#F5F5F5',
    300: '#D2D2D2',
    400: '#AAAAAA',
    500: '#969696',
    600: '#5A5A5A',
    900: '#191919',
};

const naturalGreyPalette = {
    100: '#F6F5F5',
    200: '#EFEEED',
};

const errorPalette = {
    100: '#FFCCC7',
    200: '#FF4D4F',
};

const successPalette = {
    100: '#B7EB8F',
    200: '#0B4A19',
};



export const colors = {
    backgroundColor: {
        background: neutralPalette.white,
        on_Background: orangePalette[1100],
    },

    surfaceColors: {
        surface: neutralPalette.white,
        onSurface: orangePalette[1100]
    },

    greys: {
        100: greyPalette[100],
        300: greyPalette[300],
        400: greyPalette[400],
        500: greyPalette[500],
        600: greyPalette[600],
        900: greyPalette[900],
    },

    naturalGreys: {
        100: naturalGreyPalette[100],
        200: naturalGreyPalette[200],
    },

    primaryColor: {
        primary: orangePalette[400],
        onPrimary: neutralPalette.white,
    },

    errorColor: {
        error: errorPalette[100],
        onError: errorPalette[200],
    },

    successColor: {
        sucess: successPalette[100],
        onSuccess: successPalette[200],
    },

};
