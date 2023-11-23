import { ReactElement } from "react";

export type LabelAtomProps = {
  children: React.ReactNode;
  htmlFor?: string;
  important?: boolean;
};

const LabelAtom = ({
  htmlFor,
  children,
  important=false
}: LabelAtomProps): ReactElement => {
  return (
    <label htmlFor={htmlFor ?? ""}>
      {children}{important == true ? <span>*</span> : ''}
    </label>
  );
};

export default LabelAtom;