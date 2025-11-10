import { Icon } from '@iconify/react';

// This is a placeholder. You'd have an "Add New Address" form/modal
const handleAddAddress = () => {
  alert("Open 'Add Address' modal...");
};

export default function AddressBook() {
  return (
    <div className="address-book">
      {/* Header */}
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          Address Book
        </h2>
        <button 
          onClick={handleAddAddress}
          className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-green-700"
        >
          <Icon icon="mdi:plus" fontSize={20} />
          Add New Address
        </button>
      </div>
      
      {/* List of Addresses */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        
        {/* Dummy Address Card */}
        <div className="rounded-lg border border-green-600 bg-green-50 p-5 dark:border-green-500 dark:bg-green-900/20">
          <div className="flex items-center justify-between">
            <strong className="text-lg text-gray-900 dark:text-white">Home</strong>
            <span className="rounded bg-green-600 px-2 py-0.5 text-xs font-medium text-white">
              Default
            </span>
          </div>
          <p className="mt-4 leading-relaxed text-gray-600 dark:text-gray-300">
            123 Main St<br />
            Anytown, CA 12345<br />
            United States
          </p>
          <div className="mt-5 flex gap-3">
            <button className="font-semibold text-green-600 hover:text-green-700">Edit</button>
            <button className="font-semibold text-red-500 hover:text-red-600">Delete</button>
          </div>
        </div>

        {/* Placeholder for a non-default address */}
        <div className="rounded-lg border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800">
          <div className="flex items-center justify-between">
            <strong className="text-lg text-gray-900 dark:text-white">Work</strong>
          </div>
          <p className="mt-4 leading-relaxed text-gray-600 dark:text-gray-300">
            456 Business Ave<br />
            Workville, NY 67890<br />
            United States
          </p>
          <div className="mt-5 flex gap-3">
            <button className="font-semibold text-green-600 hover:text-green-700">Edit</button>
            <button className="font-semibold text-red-500 hover:text-red-600">Delete</button>
          </div>
        </div>

        {/* Placeholder for no addresses */}
        {/* <div className="rounded-lg border border-dashed border-gray-300 bg-gray-50 p-10 text-center dark:border-gray-700 dark:bg-gray-800">
          <p className="text-lg text-gray-500 dark:text-gray-400">
            You have no saved addresses.
          </p>
        </div>
        */}

      </div>
    </div>
  );
}