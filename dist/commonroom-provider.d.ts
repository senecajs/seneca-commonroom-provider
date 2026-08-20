type CommonroomProviderOptions = {
    sdk?: Record<string, any>;
    test?: boolean;
    testopts?: Record<string, any>;
};
declare function CommonroomProvider(this: any, options: CommonroomProviderOptions): {
    exports: {
        sdk: () => any;
    };
};
export default CommonroomProvider;
